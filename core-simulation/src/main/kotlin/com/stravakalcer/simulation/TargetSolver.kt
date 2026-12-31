package com.stravakalcer.simulation

import com.stravakalcer.gpx.GeoMath
import com.stravakalcer.model.*
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min

data class TargetSolverResult(
    val solvedSpeedsMps: DoubleArray,
    val iterations: Int,
    val targetFeasible: Boolean,
    val feasibilityNote: String,
    val requestedTargetText: String,
    val achievedTargetText: String,
    val requestedMaxOrBestText: String?,
    val achievedMaxOrBestText: String?
)

object TargetSolver {
    private const val CYCLING_TOLERANCE_KMH = 0.2

    /**
     * Solves the average target while enforcing requestedMaxSpeedKmh as a
     * hard upper bound on every generated cycling speed point.
     */
    fun solve(
        track: RouteTrack,
        settings: SimulationSettings,
        downhillCandidate: DownhillCandidate?
    ): TargetSolverResult {
        val n = track.points.size
        if (n == 0) {
            return TargetSolverResult(
                solvedSpeedsMps = doubleArrayOf(),
                iterations = 0,
                targetFeasible = false,
                feasibilityNote = "Route has no trackpoints.",
                requestedTargetText = "-",
                achievedTargetText = "-",
                requestedMaxOrBestText = null,
                achievedMaxOrBestText = null
            )
        }

        val dists = DoubleArray(n) { track.points[it].segmentDistanceMeters }
        val grads = DoubleArray(n) { track.points[it].smoothedGradient }
        val totalDistance = track.totalDistanceMeters
        val params = settings.activeProfileParams
        val isCycling = settings.sport == SportType.CYCLING

        val (minEffortMps, maxEffortMps) = if (isCycling) {
            Pair(GeoMath.kmhToMps(5.0), GeoMath.kmhToMps(95.0))
        } else {
            Pair(1.67, 6.06)
        }

        val targetSpeedKmh = if (isCycling) {
            settings.targetAverageSpeedKmh ?: 28.0
        } else {
            val paceSec = settings.targetAveragePaceSecondsPerKm ?: 330.0
            GeoMath.mpsToKmh(GeoMath.paceSecondsPerKmToMps(paceSec))
        }

        val requestedMax = if (isCycling) settings.requestedMaxSpeedKmh?.takeIf { it > 0.0 } else null

        var lowEffort = minEffortMps
        var highEffort = maxEffortMps
        var bestSpeeds = DoubleArray(n)
        var bestAvgKmh = 0.0
        var iterations = 0
        var bestDiff = Double.POSITIVE_INFINITY

        val minFeasible = evaluateAverageKmh(
            minEffortMps, grads, dists, totalDistance, isCycling, params, downhillCandidate, settings, requestedMax
        )
        val maxFeasible = evaluateAverageKmh(
            maxEffortMps, grads, dists, totalDistance, isCycling, params, downhillCandidate, settings, requestedMax
        )

        if (targetSpeedKmh <= minFeasible.second) {
            bestSpeeds = minFeasible.first
            bestAvgKmh = minFeasible.second
            bestDiff = abs(bestAvgKmh - targetSpeedKmh)
            iterations = 1
        } else if (targetSpeedKmh >= maxFeasible.second) {
            bestSpeeds = maxFeasible.first
            bestAvgKmh = maxFeasible.second
            bestDiff = abs(bestAvgKmh - targetSpeedKmh)
            iterations = 1
        } else {
            repeat(42) {
                iterations++
                val midEffort = (lowEffort + highEffort) / 2.0
                val (speeds, avgKmh) = evaluateAverageKmh(
                    midEffort, grads, dists, totalDistance, isCycling, params, downhillCandidate, settings, requestedMax
                )
                val diff = abs(avgKmh - targetSpeedKmh)
                if (diff < bestDiff) {
                    bestDiff = diff
                    bestSpeeds = speeds
                    bestAvgKmh = avgKmh
                }
                if (diff <= if (isCycling) CYCLING_TOLERANCE_KMH else 0.15) return@repeat
                if (avgKmh < targetSpeedKmh) lowEffort = midEffort else highEffort = midEffort
            }
        }

        // Final defensive clamp; no later smoothing or processing may exceed the user cap.
        if (requestedMax != null) {
            val capMps = GeoMath.kmhToMps(requestedMax)
            for (i in bestSpeeds.indices) bestSpeeds[i] = min(bestSpeeds[i], capMps)
            bestAvgKmh = averageSpeedKmh(bestSpeeds, dists, totalDistance)
        }

        val actualMaxKmh = GeoMath.mpsToKmh(bestSpeeds.maxOrNull() ?: 0.0)
        val bestPaceSec = GeoMath.mpsToPaceSecondsPerKm(bestSpeeds.maxOrNull() ?: 1.0)
        val averageFeasible = abs(bestAvgKmh - targetSpeedKmh) <= if (isCycling) 0.25 else 0.15
        val peakFeasible = requestedMax == null || (
            downhillCandidate != null &&
            actualMaxKmh >= min(requestedMax, downhillCandidate.achievableMaxSpeedKmh) - 0.6
        )
        val feasible = averageFeasible && (requestedMax == null || peakFeasible)

        val note = when {
            requestedMax != null && targetSpeedKmh > requestedMax + 0.05 ->
                "Average speed target (${"%.1f".format(targetSpeedKmh)} km/h) exceeds the requested maximum speed (${"%.1f".format(requestedMax)} km/h). The maximum-speed ceiling was preserved."
            !averageFeasible ->
                "Requested average speed is not feasible under the route and maximum-speed constraints. Closest valid solution: ${"%.1f".format(bestAvgKmh)} km/h."
            requestedMax != null && !peakFeasible ->
                "Average speed was achieved, but the route cannot reach the requested peak speed. The maximum-speed ceiling was preserved."
            else ->
                "Average-speed target achieved within tolerance; requested maximum speed is enforced as a hard ceiling."
        }

        val requestedTargetText = if (isCycling) {
            "${"%.1f".format(targetSpeedKmh)} km/h"
        } else {
            "${GeoMath.formatPace(settings.targetAveragePaceSecondsPerKm ?: 330.0)} min/km"
        }
        val achievedTargetText = if (isCycling) {
            "${"%.1f".format(bestAvgKmh)} km/h"
        } else {
            val achievedPace = GeoMath.mpsToPaceSecondsPerKm(GeoMath.kmhToMps(bestAvgKmh))
            "${GeoMath.formatPace(achievedPace)} min/km"
        }
        val requestedMaxText = if (isCycling) {
            requestedMax?.let { "${"%.1f".format(it)} km/h" }
        } else {
            settings.requestedBestPaceSecondsPerKm?.let { "${GeoMath.formatPace(it)} min/km" }
        }
        val achievedMaxText = if (isCycling) {
            "${"%.1f".format(actualMaxKmh)} km/h"
        } else {
            "${GeoMath.formatPace(bestPaceSec)} min/km"
        }

        return TargetSolverResult(
            solvedSpeedsMps = bestSpeeds,
            iterations = iterations,
            targetFeasible = feasible,
            feasibilityNote = note,
            requestedTargetText = requestedTargetText,
            achievedTargetText = achievedTargetText,
            requestedMaxOrBestText = requestedMaxText,
            achievedMaxOrBestText = achievedMaxText
        )
    }

    private fun evaluateAverageKmh(
        baseEffortMps: Double,
        grads: DoubleArray,
        dists: DoubleArray,
        totalDistanceMeters: Double,
        isCycling: Boolean,
        params: ProfileParameters,
        downhillCandidate: DownhillCandidate?,
        settings: SimulationSettings,
        requestedMaxKmh: Double?
    ): Pair<DoubleArray, Double> {
        val rawSpeeds = DoubleArray(grads.size)
        for (i in grads.indices) {
            rawSpeeds[i] = if (isCycling) {
                CyclingSimulationEngine.computeTerrainSpeedMps(grads[i], baseEffortMps, params)
            } else {
                RunningSimulationEngine.computeTerrainSpeedMps(grads[i], baseEffortMps, params)
            }
        }

        if (downhillCandidate != null) {
            if (isCycling && requestedMaxKmh != null) {
                val routePotentialKmh = min(requestedMaxKmh, downhillCandidate.achievableMaxSpeedKmh)
                CyclingSimulationEngine.applyMaxSpeedOpportunity(rawSpeeds, dists, downhillCandidate, routePotentialKmh)
            } else if (!isCycling && settings.requestedBestPaceSecondsPerKm != null) {
                RunningSimulationEngine.applyBestPaceOpportunity(
                    rawSpeeds, downhillCandidate, settings.requestedBestPaceSecondsPerKm
                )
            }
        }

        val smoothed = if (isCycling) {
            CyclingSimulationEngine.smoothSpeeds(rawSpeeds, dists, params)
        } else {
            RunningSimulationEngine.smoothSpeeds(rawSpeeds, dists, params)
        }

        // Clamp after smoothing because momentum carry can otherwise exceed the input ceiling.
        val hardCapMps = requestedMaxKmh?.let { GeoMath.kmhToMps(it) }
        if (hardCapMps != null) {
            for (i in smoothed.indices) smoothed[i] = min(smoothed[i], hardCapMps)
        }

        return Pair(smoothed, averageSpeedKmh(smoothed, dists, totalDistanceMeters))
    }

    private fun averageSpeedKmh(
        speedsMps: DoubleArray,
        distancesMeters: DoubleArray,
        totalDistanceMeters: Double
    ): Double {
        var movingTimeSec = 0.0
        for (i in 1 until speedsMps.size) {
            movingTimeSec += distancesMeters[i] / max(0.5, speedsMps[i])
        }
        return if (movingTimeSec > 0.0) (totalDistanceMeters / movingTimeSec) * 3.6 else 0.0
    }
}
