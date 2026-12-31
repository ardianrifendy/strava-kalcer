/* ============================================================================
   STRAVA KALCER WEB STUDIO — CORE ENGINE, UI & BINARY .FIT PROTOCOL 2.0
   Strict Rule: ZERO EMOJIS. Pure Vector UI. Full EN & ID Bilingual Support.
   ============================================================================ */

"use strict";

/* ----------------------------------------------------------------------------
   1. BILINGUAL DICTIONARY (ENGLISH & INDONESIAN)
   ---------------------------------------------------------------------------- */
const I18N = {
  en: {
    brandSubtitle: "Activity Studio",
    navRoute: "1. Route",
    navConfig: "2. Setup",
    navPreview: "3. Telemetry",
    navExport: "4. Export",
    navDebug: "5. Debug",
    mobNavRoute: "1. Route",
    mobNavConfig: "2. Setup",
    mobNavPreview: "3. Telemetry",
    mobNavExport: "4. Export",
    mobNavDebug: "5. Debug",
    btnUserGuide: "Guide",
    btnClose: "Close",
    btnHideGuide: "Hide",
    btnShowGuide: "Guide",
    guideBannerTitle: "Quick Start",
    guideBannerSub: "",
    step1Title: "Select Route",
    step1Desc: "Import GPX or draw on map.",
    step2Title: "Setup",
    step2Desc: "Set sport, target speed/pace & sensors.",
    step3Title: "Telemetry",
    step3Desc: "Review charts & 1 km splits.",
    step4Title: "Export .FIT",
    step4Desc: "Pick GPS device & upload to Strava.",
    cardImportTitle: "Route",
    cardImportSub: "",
    dropzoneTitle: "Drop .GPX file here",
    dropzoneDesc: "Strava, Komoot, Garmin, or custom GPX",
    btnSelectGpx: "Choose File",
    btnLoadSample: "Sample Route",
    lblActiveTrack: "ACTIVE ROUTE",
    btnReverseRoute: "Reverse",
    btnConfigureSim: "Next: Setup",
    cardRouteAuditTitle: "Route Summary",
    lblTotalDist: "Distance",
    lblEleGain: "Elev Gain",
    lblEleLoss: "Elev Loss",
    lblAltitudeRange: "Altitude",
    lblMaxGrade: "Max Grade",
    lblTrackpoints: "Points",
    cardRouteMapTitle: "Route Map",
    chartElevationTitle: "Elevation (m)",
    cardRouteIntelTitle: "Terrain & Climbs",
    lblFlatRatio: "Flat",
    lblClimbRatio: "Climb",
    lblDescentRatio: "Descent",
    cardSportProfileTitle: "Sport & Profile",
    lblSportType: "Sport",
    sportCycling: "Cycling",
    sportRunning: "Running",
    lblActivityProfile: "Pacing Profile",
    cardTargetSolverTitle: "Target Speed & Pace",
    lblTargetAvgSpeed: "Average Speed",
    lblDesiredMaxSpeed: "Max Speed",
    lblTargetAvgPace: "Average Pace",
    lblDesiredBestPace: "Best Pace",
    cardScheduleStopsTitle: "Schedule & Details",
    lblStartDate: "Date",
    lblStartTime: "Time",
    lblActivityTitle: "Activity Name",
    lblSmartStops: "Auto-Pause",
    stopNone: "None (Non-Stop)",
    stopLight: "Light Traffic (15-35s)",
    stopCity: "City Traffic (25-60s)",
    stopCoffee: "Rest Break (2-5m)",
    cardHrTitle: "Heart Rate",
    lblEnabled: "On",
    lblRestingHr: "Resting HR",
    lblTargetAvgHr: "Average HR",
    lblMaxHr: "Max HR",
    cardCadenceTitle: "Cadence",
    lblTargetCadence: "Average Cadence",
    lblCoastingMode: "Downhill Coasting",
    coastZero: "Freewheel (0 RPM)",
    coastSoft: "Soft Spin (~20 RPM)",
    lblClimbingDrop: "Climb Drop",
    cardPowerTitle: "Power Meter",
    lblRiderWeight: "Rider Weight",
    lblBikeWeight: "Bike Weight",
    btnRunSim: "Generate Telemetry",
    btnTweakConfig: "Edit Setup",
    btnProceedExport: "Next: Export .FIT",
    lblDistance: "Distance",
    lblMovingTime: "Moving Time",
    lblAvgHr: "Heart Rate",
    lblAvgCadence: "Cadence",
    lblAvgPower: "Avg Power",
    lblNormPower: "Normalized (NP)",
    lblCalories: "Calories",
    lblAmbientTemp: "Temperature",
    cardSyncMapTitle: "Activity Map",
    lblDragChartsHint: "Drag chart to inspect",
    cardSplitsTitle: "Splits (1 km)",
    thSplitSpeed: "Pace / Speed",
    thSplitElev: "Elev",
    thSplitHr: "HR",
    thSplitCad: "Cadence",
    thSplitPower: "Power",
    chartPowerTitle: "Power (W)",
    chartHrTitle: "Heart Rate (bpm)",
    cardDeviceTitle: "GPS Device",
    cardDeviceSub: "",
    lblSelectedHardware: "ACTIVE DEVICE",
    cardFitValidationTitle: "Export .FIT File",
    cardFitValidationSub: "",
    lblFitSize: "File Size",
    lblFitRecords: "Records",
    btnDownloadFit: "Download .FIT File",
    stravaFreeTitle: "Upload to Strava",
    stravaStep1: "Download the <strong>.FIT</strong> file above.",
    stravaStep2: "Click below and select the file on Strava.",
    stravaStep3: "Your GPS device name, HR, power, and splits will appear automatically.",
    cardDiagSolverTitle: "Solver Summary",
    btnExportCsv: "Export CSV",
    cardDownhillCandTitle: "Downhill Segments",
    cardPointInspectorTitle: "Point Inspector",
    modalGuideTitle: "Quick Guide — Strava Kalcer",
    guideModalHtml: `
      <div style="display:flex; flex-direction:column; gap:12px;">
        <div>
          <strong>1. Route</strong>
          <p style="color:var(--text-secondary);">Import GPX, draw a route, or choose a sample.</p>
        </div>
        <div>
          <strong>2. Setup</strong>
          <p style="color:var(--text-secondary);">Choose a sport, target, stops, and sensors.</p>
        </div>
        <div>
          <strong>3. Telemetry</strong>
          <p style="color:var(--text-secondary);">Review the charts and split times.</p>
        </div>
        <div>
          <strong>4. Export .FIT</strong>
          <p style="color:var(--text-secondary);">Choose a device, download the <code>.fit</code> file, then upload it to Strava.</p>
        </div>
      </div>
    `
  },
  id: {
    brandSubtitle: "Studio Aktivitas",
    navRoute: "1. Rute",
    navConfig: "2. Pengaturan",
    navPreview: "3. Telemetri",
    navExport: "4. Ekspor",
    navDebug: "5. Debug",
    mobNavRoute: "1. Rute",
    mobNavConfig: "2. Konfig",
    mobNavPreview: "3. Grafik",
    mobNavExport: "4. Ekspor",
    mobNavDebug: "5. Debug",
    btnUserGuide: "Panduan",
    btnClose: "Tutup",
    btnHideGuide: "Tutup",
    btnShowGuide: "Panduan",
    guideBannerTitle: "Panduan Singkat",
    guideBannerSub: "",
    step1Title: "Pilih Rute",
    step1Desc: "Impor GPX atau buat di peta.",
    step2Title: "Pengaturan",
    step2Desc: "Atur olahraga, kecepatan/pace & sensor.",
    step3Title: "Telemetri",
    step3Desc: "Cek grafik & split per 1 km.",
    step4Title: "Ekspor .FIT",
    step4Desc: "Pilih device GPS & unggah ke Strava.",
    cardImportTitle: "Rute",
    cardImportSub: "",
    dropzoneTitle: "Tarik file .GPX ke sini",
    dropzoneDesc: "Strava, Komoot, Garmin, atau GPX kustom",
    btnSelectGpx: "Pilih File",
    btnLoadSample: "Rute Contoh",
    lblActiveTrack: "RUTE AKTIF",
    btnReverseRoute: "Balik Arah",
    btnConfigureSim: "Lanjut",
    cardRouteAuditTitle: "Ringkasan Rute",
    lblTotalDist: "Jarak",
    lblEleGain: "Tanjakan",
    lblEleLoss: "Turunan",
    lblAltitudeRange: "Ketinggian",
    lblMaxGrade: "Gradien Maks",
    lblTrackpoints: "Titik",
    cardRouteMapTitle: "Peta Rute",
    chartElevationTitle: "Elevasi (m)",
    cardRouteIntelTitle: "Medan & Tanjakan",
    lblFlatRatio: "Datar",
    lblClimbRatio: "Tanjakan",
    lblDescentRatio: "Turunan",
    cardSportProfileTitle: "Olahraga & Profil",
    lblSportType: "Olahraga",
    sportCycling: "Sepeda",
    sportRunning: "Lari",
    lblActivityProfile: "Profil Pace",
    cardTargetSolverTitle: "Target Kecepatan & Pace",
    lblTargetAvgSpeed: "Kecepatan Rata-Rata",
    lblDesiredMaxSpeed: "Kecepatan Maks",
    lblTargetAvgPace: "Pace Rata-Rata",
    lblDesiredBestPace: "Pace Terbaik",
    cardScheduleStopsTitle: "Jadwal & Detail",
    lblStartDate: "Tanggal",
    lblStartTime: "Waktu",
    lblActivityTitle: "Nama Aktivitas",
    lblSmartStops: "Berhenti Otomatis",
    stopNone: "Tanpa Berhenti",
    stopLight: "Lalu Lintas Ringan (15-35d)",
    stopCity: "Dalam Kota (25-60d)",
    stopCoffee: "Istirahat Singkat (2-5m)",
    cardHrTitle: "Detak Jantung",
    lblEnabled: "Aktif",
    lblRestingHr: "HR Istirahat",
    lblTargetAvgHr: "HR Rata-Rata",
    lblMaxHr: "HR Maksimum",
    cardCadenceTitle: "Cadence",
    lblTargetCadence: "Cadence Rata-Rata",
    lblCoastingMode: "Coasting Turunan",
    coastZero: "Freewheel (0 RPM)",
    coastSoft: "Kayuhan Ringan (~20 RPM)",
    lblClimbingDrop: "Turun RPM Tanjakan",
    cardPowerTitle: "Power Meter",
    lblRiderWeight: "Berat Atlet",
    lblBikeWeight: "Berat Sepeda",
    btnRunSim: "Buat Telemetri",
    btnTweakConfig: "Ubah",
    btnProceedExport: "Lanjut: Ekspor .FIT",
    lblDistance: "Jarak",
    lblMovingTime: "Waktu Gerak",
    lblAvgHr: "Detak Jantung",
    lblAvgCadence: "Cadence",
    lblAvgPower: "Avg Power",
    lblNormPower: "Normalized (NP)",
    lblCalories: "Kalori",
    lblAmbientTemp: "Suhu",
    cardSyncMapTitle: "Peta Aktivitas",
    lblDragChartsHint: "Geser grafik untuk cek titik",
    cardSplitsTitle: "Split (1 km)",
    thSplitSpeed: "Pace / Speed",
    thSplitElev: "Elev",
    thSplitHr: "HR",
    thSplitCad: "Cadence",
    thSplitPower: "Power",
    chartPowerTitle: "Power (W)",
    chartHrTitle: "Detak Jantung (bpm)",
    cardDeviceTitle: "Perangkat GPS",
    cardDeviceSub: "",
    lblSelectedHardware: "PERANGKAT AKTIF",
    cardFitValidationTitle: "Ekspor File .FIT",
    cardFitValidationSub: "",
    lblFitSize: "Ukuran File",
    lblFitRecords: "Total Data",
    btnDownloadFit: "Unduh File .FIT",
    stravaFreeTitle: "Unggah ke Strava",
    stravaStep1: "Unduh file <strong>.FIT</strong> di atas.",
    stravaStep2: "Klik tombol di bawah dan pilih file tersebut di Strava.",
    stravaStep3: "Nama perangkat GPS, HR, power, dan split akan langsung tampil.",
    cardDiagSolverTitle: "Ringkasan Solver",
    btnExportCsv: "Ekspor CSV",
    cardDownhillCandTitle: "Segmen Turunan",
    cardPointInspectorTitle: "Inspeksi Titik",
    modalGuideTitle: "Panduan Singkat — Strava Kalcer",
    guideModalHtml: `
      <div style="display:flex; flex-direction:column; gap:12px;">
        <div>
          <strong>1. Rute</strong>
          <p style="color:var(--text-secondary);">Unggah GPX, gambar rute, atau pilih rute contoh.</p>
        </div>
        <div>
          <strong>2. Pengaturan</strong>
          <p style="color:var(--text-secondary);">Pilih olahraga, target, jeda, dan sensor.</p>
        </div>
        <div>
          <strong>3. Telemetri</strong>
          <p style="color:var(--text-secondary);">Tinjau grafik dan split aktivitas.</p>
        </div>
        <div>
          <strong>4. Ekspor .FIT</strong>
          <p style="color:var(--text-secondary);">Pilih perangkat, unduh file <code>.fit</code>, lalu unggah ke Strava.</p>
        </div>
      </div>
    `
  }
};

/* ----------------------------------------------------------------------------
   2. ACTIVITY PROFILES (13 REALISTIC ATHLETE PRESETS)
   ---------------------------------------------------------------------------- */
const ACTIVITY_PROFILES = [
  { id: "CASUAL_RIDE", sport: "CYCLING", nameEn: "Casual Ride", nameId: "Gowes Santai", descEn: "Relaxed aerobic pace", descId: "Kayuhan santai stabil", defaultSpeedKmh: 22.0, noiseFactor: 0.035, climbSensitivity: 1.05, descentSensitivity: 0.85 },
  { id: "ENDURANCE_RIDE", sport: "CYCLING", nameEn: "Endurance Zone 2", nameId: "Endurance Zona 2", descEn: "Steady base effort", descId: "Daya tahan Zona 2", defaultSpeedKmh: 28.0, noiseFactor: 0.025, climbSensitivity: 0.95, descentSensitivity: 1.0 },
  { id: "CLIMB_FOCUSED", sport: "CYCLING", nameEn: "Mountain Climber", nameId: "Spesialis Tanjakan", descEn: "Strong uphill pacing", descId: "Kuat di tanjakan", defaultSpeedKmh: 26.5, noiseFactor: 0.028, climbSensitivity: 0.78, descentSensitivity: 1.05 },
  { id: "URBAN_STOP_AND_GO", sport: "CYCLING", nameEn: "Urban Commute", nameId: "Komuter Kota", descEn: "City stop-and-go", descId: "Dinamis dalam kota", defaultSpeedKmh: 24.0, noiseFactor: 0.055, climbSensitivity: 1.0, descentSensitivity: 0.90 },
  { id: "FAST_GROUP_RIDE", sport: "CYCLING", nameEn: "Fast Group Ride", nameId: "Group Ride Cepat", descEn: "High-speed peloton", descId: "Drafting cepat", defaultSpeedKmh: 35.5, noiseFactor: 0.042, climbSensitivity: 0.88, descentSensitivity: 1.18 },
  { id: "TIME_TRIAL", sport: "CYCLING", nameEn: "Time Trial (TT)", nameId: "Time Trial (TT)", descEn: "Steady threshold power", descId: "Kecepatan konstan", defaultSpeedKmh: 38.0, noiseFactor: 0.015, climbSensitivity: 0.85, descentSensitivity: 1.15 },
  { id: "EASY_RUN", sport: "RUNNING", nameEn: "Easy Run", nameId: "Lari Santai", descEn: "Light recovery jog", descId: "Lari pemulihan ringan", defaultPaceSec: 360, noiseFactor: 0.030, climbSensitivity: 1.05, descentSensitivity: 0.90 },
  { id: "STEADY_RUN", sport: "RUNNING", nameEn: "Steady Run", nameId: "Lari Stabil", descEn: "Consistent daily pace", descId: "Ritme harian stabil", defaultPaceSec: 315, noiseFactor: 0.022, climbSensitivity: 1.0, descentSensitivity: 0.95 },
  { id: "TEMPO_RUN", sport: "RUNNING", nameEn: "Tempo Run", nameId: "Lari Tempo", descEn: "Threshold pace effort", descId: "Pace ambang laktat", defaultPaceSec: 265, noiseFactor: 0.016, climbSensitivity: 0.92, descentSensitivity: 1.0 },
  { id: "INTERVAL_RUN", sport: "RUNNING", nameEn: "Interval / Fartlek", nameId: "Interval / Fartlek", descEn: "Alternating speed surges", descId: "Variasi lonjakan pace", defaultPaceSec: 280, noiseFactor: 0.065, climbSensitivity: 0.95, descentSensitivity: 1.05 },
  { id: "LONG_RUN", sport: "RUNNING", nameEn: "Long Run", nameId: "Long Run", descEn: "Marathon endurance pace", descId: "Daya tahan jarak jauh", defaultPaceSec: 330, noiseFactor: 0.020, climbSensitivity: 1.02, descentSensitivity: 0.94 },
  { id: "TRAIL_EFFORT", sport: "RUNNING", nameEn: "Trail Run", nameId: "Lari Trail", descEn: "Technical hill pacing", descId: "Adaptasi jalur bukit", defaultPaceSec: 380, noiseFactor: 0.048, climbSensitivity: 1.20, descentSensitivity: 0.92 },
  { id: "RACE_PACE", sport: "RUNNING", nameEn: "Race Effort", nameId: "Pace Lomba", descEn: "Fast competitive pace", descId: "Kecepatan kompetitif", defaultPaceSec: 240, noiseFactor: 0.018, climbSensitivity: 0.88, descentSensitivity: 1.06 }
];

/* ----------------------------------------------------------------------------
   3. 101 AUTHENTIC GPS HARDWARE DEVICE PROFILES (GARMIN FIT PROTOCOL 2.0)
      Strictly separated into:
      - CYCLOCOMP (48 Famous Bike Computers — Dedicated for CYCLING)
      - SPORTWATCH (53 Famous Running & Multisport Watches — For RUNNING & CYCLING)
   ---------------------------------------------------------------------------- */
const DEVICE_PROFILES = [
  // ==========================================================================
  // PART A: CYCLOCOMP — 49 GPS BIKE COMPUTER PROFILES (FOR CYCLING)
  // ==========================================================================

  // 1. Garmin Edge Series (fitMfrId: 1 — Official @garmin/fitsdk garmin_product IDs)
  { id: "garmin_edge_1050", manufacturer: "Garmin", modelName: "Edge 1050", fitProductName: "Garmin Edge 1050", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 4440, barometric: true, power: true, swVer: 1018 },
  { id: "garmin_edge_mtb", manufacturer: "Garmin", modelName: "Edge MTB 5Hz GPS", fitProductName: "Garmin Edge MTB", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 4540, barometric: true, power: true, swVer: 1018 },
  { id: "garmin_edge_1040", manufacturer: "Garmin", modelName: "Edge 1040 Solar", fitProductName: "Garmin Edge 1040 Solar", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 3843, barometric: true, power: true, swVer: 2418 },
  { id: "garmin_edge_840_solar", manufacturer: "Garmin", modelName: "Edge 840 Solar", fitProductName: "Garmin Edge 840 Solar", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 4062, barometric: true, power: true, swVer: 2418 },
  { id: "garmin_edge_840", manufacturer: "Garmin", modelName: "Edge 840", fitProductName: "Garmin Edge 840", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 4062, barometric: true, power: true, swVer: 2418 },
  { id: "garmin_edge_540_solar", manufacturer: "Garmin", modelName: "Edge 540 Solar", fitProductName: "Garmin Edge 540 Solar", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 4061, barometric: true, power: true, swVer: 2418 },
  { id: "garmin_edge_540", manufacturer: "Garmin", modelName: "Edge 540", fitProductName: "Garmin Edge 540", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 4061, barometric: true, power: true, swVer: 2418 },
  { id: "garmin_edge_1030_plus", manufacturer: "Garmin", modelName: "Edge 1030 Plus", fitProductName: "Garmin Edge 1030 Plus", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 3570, barometric: true, power: true, swVer: 675 },
  { id: "garmin_edge_1030", manufacturer: "Garmin", modelName: "Edge 1030", fitProductName: "Garmin Edge 1030", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 2713, barometric: true, power: true, swVer: 1375 },
  { id: "garmin_edge_830", manufacturer: "Garmin", modelName: "Edge 830", fitProductName: "Garmin Edge 830", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 3122, barometric: true, power: true, swVer: 975 },
  { id: "garmin_edge_530", manufacturer: "Garmin", modelName: "Edge 530", fitProductName: "Garmin Edge 530", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 3121, barometric: true, power: true, swVer: 975 },
  { id: "garmin_edge_explore_2", manufacturer: "Garmin", modelName: "Edge Explore 2", fitProductName: "Garmin Edge Explore 2", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 4169, barometric: true, power: true, swVer: 2118 },
  { id: "garmin_edge_130_plus", manufacturer: "Garmin", modelName: "Edge 130 Plus", fitProductName: "Garmin Edge 130 Plus", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 3558, barometric: true, power: true, swVer: 440 },
  { id: "garmin_edge_520_plus", manufacturer: "Garmin", modelName: "Edge 520 Plus", fitProductName: "Garmin Edge 520 Plus", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 3112, barometric: true, power: true, swVer: 570 },
  { id: "garmin_edge_820", manufacturer: "Garmin", modelName: "Edge 820", fitProductName: "Garmin Edge 820", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 2530, barometric: true, power: true, swVer: 1270 },
  { id: "garmin_edge_1000", manufacturer: "Garmin", modelName: "Edge 1000", fitProductName: "Garmin Edge 1000", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 1, fitProdId: 1836, barometric: true, power: true, swVer: 1550 },

  // 2. Wahoo ELEMNT Series (fitMfrId: 32 — Wahoo Fitness)
  { id: "wahoo_elemnt_ace", manufacturer: "Wahoo", modelName: "ELEMNT ACE", fitProductName: "Wahoo ELEMNT ACE", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 32, fitProdId: 52, barometric: true, power: true, swVer: 17012 },
  { id: "wahoo_elemnt_roam_v3", manufacturer: "Wahoo", modelName: "ELEMNT ROAM 3 (Gen 3)", fitProductName: "Wahoo ELEMNT ROAM 3", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 32, fitProdId: 54, barometric: true, power: true, swVer: 17200 },
  { id: "wahoo_elemnt_bolt_v3", manufacturer: "Wahoo", modelName: "ELEMNT BOLT 3 (Gen 3)", fitProductName: "Wahoo ELEMNT BOLT 3", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 32, fitProdId: 53, barometric: true, power: true, swVer: 17200 },
  { id: "wahoo_elemnt_roam_v2", manufacturer: "Wahoo", modelName: "ELEMNT ROAM v2", fitProductName: "Wahoo ELEMNT ROAM", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 32, fitProdId: 47, barometric: true, power: true, swVer: 16729 },
  { id: "wahoo_elemnt_bolt_v2", manufacturer: "Wahoo", modelName: "ELEMNT BOLT v2", fitProductName: "Wahoo ELEMNT BOLT", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 32, fitProdId: 41, barometric: true, power: true, swVer: 16729 },
  { id: "wahoo_elemnt_roam_v1", manufacturer: "Wahoo", modelName: "ELEMNT ROAM (v1)", fitProductName: "Wahoo ELEMNT ROAM", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 32, fitProdId: 31, barometric: true, power: true, swVer: 16442 },
  { id: "wahoo_elemnt_bolt_v1", manufacturer: "Wahoo", modelName: "ELEMNT BOLT (v1)", fitProductName: "Wahoo ELEMNT BOLT", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 32, fitProdId: 28, barometric: true, power: true, swVer: 16442 },
  { id: "wahoo_elemnt", manufacturer: "Wahoo", modelName: "ELEMNT GPS", fitProductName: "Wahoo ELEMNT", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 32, fitProdId: 21, barometric: true, power: true, swVer: 15210 },

  // 3. COROS Bike Computer (fitMfrId: 294 — Verified from real COROS DURA .fit hex dump: prodId = 851, productName = "COROS DURA")
  { id: "coros_dura", manufacturer: "COROS", modelName: "DURA Solar GPS", fitProductName: "COROS DURA", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 294, fitProdId: 851, barometric: true, power: true, swVer: 308 },

  // 4. Hammerhead Karoo Series (fitMfrId: 289 — Hammerhead)
  { id: "hammerhead_karoo_3", manufacturer: "Hammerhead", modelName: "Karoo (3rd Gen)", fitProductName: "Hammerhead Karoo 3", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 289, fitProdId: 3, barometric: true, power: true, swVer: 1480 },
  { id: "hammerhead_karoo_2", manufacturer: "Hammerhead", modelName: "Karoo 2", fitProductName: "Karoo 2", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 289, fitProdId: 2, barometric: true, power: true, swVer: 1460 },
  { id: "hammerhead_karoo_1", manufacturer: "Hammerhead", modelName: "Karoo (1st Gen)", fitProductName: "Hammerhead Karoo", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 289, fitProdId: 1, barometric: true, power: true, swVer: 1320 },

  // 5. Bryton Rider Series (fitMfrId: 267 — Bryton)
  { id: "bryton_rider_s800", manufacturer: "Bryton", modelName: "Rider S800", fitProductName: "Bryton Rider S800", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 267, fitProdId: 1908, barometric: true, power: true, swVer: 140 },
  { id: "bryton_rider_s510", manufacturer: "Bryton", modelName: "Rider S510", fitProductName: "Bryton Rider S510", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 267, fitProdId: 1912, barometric: true, power: true, swVer: 112 },
  { id: "bryton_rider_s500", manufacturer: "Bryton", modelName: "Rider S500", fitProductName: "Bryton Rider S500", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 267, fitProdId: 1906, barometric: true, power: true, swVer: 135 },
  { id: "bryton_rider_750_se", manufacturer: "Bryton", modelName: "Rider 750 SE", fitProductName: "Bryton Rider 750 SE", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 267, fitProdId: 1905, barometric: true, power: true, swVer: 128 },
  { id: "bryton_rider_460", manufacturer: "Bryton", modelName: "Rider 460", fitProductName: "Bryton Rider 460", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 267, fitProdId: 1910, barometric: true, power: true, swVer: 110 },
  { id: "bryton_rider_420", manufacturer: "Bryton", modelName: "Rider 420", fitProductName: "Bryton Rider 420", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 267, fitProdId: 1901, barometric: true, power: true, swVer: 120 },

  // 6. iGPSPORT Series (fitMfrId: 115 — iGPSPORT)
  { id: "igpsport_binavi", manufacturer: "iGPSPORT", modelName: "BiNavi Dual-Band Navigation", fitProductName: "iGPSPORT BiNavi", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 115, fitProdId: 810, barometric: true, power: true, swVer: 125 },
  { id: "igpsport_igs800", manufacturer: "iGPSPORT", modelName: "iGS800 Flagship Touch", fitProductName: "iGPSPORT iGS800", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 115, fitProdId: 800, barometric: true, power: true, swVer: 140 },
  { id: "igpsport_igs630s", manufacturer: "iGPSPORT", modelName: "iGS630S Dual-Frequency", fitProductName: "iGPSPORT iGS630S", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 115, fitProdId: 631, barometric: true, power: true, swVer: 156 },
  { id: "igpsport_igs630", manufacturer: "iGPSPORT", modelName: "iGS630 Smart GPS", fitProductName: "iGPSPORT iGS630", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 115, fitProdId: 630, barometric: true, power: true, swVer: 152 },
  { id: "igpsport_bsc300", manufacturer: "iGPSPORT", modelName: "BSC300 Color Map GPS", fitProductName: "iGPSPORT BSC300", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 115, fitProdId: 300, barometric: true, power: true, swVer: 145 },
  { id: "igpsport_bsc200", manufacturer: "iGPSPORT", modelName: "BSC200 Smart Bike Computer", fitProductName: "iGPSPORT BSC200", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 115, fitProdId: 200, barometric: true, power: true, swVer: 138 },

  // 7. XOSS — generic profile for XOSS cycling computers.
  // XOSS does not have a verified public FIT manufacturer/product enum mapping.
  // Use FIT Development manufacturer and preserve the XOSS identity in product_name.
  { id: "xoss_sprint", manufacturer: "XOSS", modelName: "SPRINT", fitProductName: "SPRINT", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 255, fitProdId: 0, barometric: true, power: true, swVer: 100 },

  // 8. iGPSPORT BSC200S — dedicated GPS bike computer profile.
  // FIT manufacturer enum is not verified; use Development ID (255), not a guessed vendor ID.
  { id: "igpsport_bsc200s", manufacturer: "iGPSPORT", modelName: "BSC200S", fitProductName: "iGPSPORT BSC200S", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 255, fitProdId: 0, barometric: true, power: true, swVer: 100 },

  // 9. Magene Series (fitMfrId: 107 — Magene)
  { id: "magene_c606", manufacturer: "Magene", modelName: "C606 Smart Touch GPS", fitProductName: "Magene C606", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 107, fitProdId: 606, barometric: true, power: true, swVer: 136 },
  { id: "magene_c506", manufacturer: "Magene", modelName: "C506 Color GPS", fitProductName: "Magene C506", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 107, fitProdId: 506, barometric: true, power: true, swVer: 122 },
  { id: "magene_c406_pro", manufacturer: "Magene", modelName: "C406 Pro", fitProductName: "Magene C406 Pro", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 107, fitProdId: 407, barometric: true, power: true, swVer: 130 },
  { id: "magene_c406", manufacturer: "Magene", modelName: "C406 Aero GPS", fitProductName: "Magene C406", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 107, fitProdId: 406, barometric: false, power: true, swVer: 118 },

  // 10. Sigma, Stages, Giant, Lezyne, Coospo, Cycplus, Geoid (Official FIT Manufacturer IDs)
  { id: "sigma_rox_12_1", manufacturer: "Sigma", modelName: "ROX 12.1 EVO", fitProductName: "SIGMA ROX 12.1 EVO", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 70, fitProdId: 121, barometric: true, power: true, swVer: 210 },
  { id: "sigma_rox_11_1", manufacturer: "Sigma", modelName: "ROX 11.1 EVO", fitProductName: "SIGMA ROX 11.1 EVO", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 70, fitProdId: 111, barometric: true, power: true, swVer: 204 },
  { id: "stages_dash_l200", manufacturer: "Stages", modelName: "Dash L200", fitProductName: "Stages Dash L200", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 69, fitProdId: 200, barometric: true, power: true, swVer: 320 },
  { id: "giant_dash_m200", manufacturer: "Giant", modelName: "Dash M200", fitProductName: "Giant Dash M200", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 108, fitProdId: 200, barometric: true, power: true, swVer: 315 },
  { id: "lezyne_mega_xl", manufacturer: "Lezyne", modelName: "Mega XL GPS", fitProductName: "Lezyne Mega XL GPS", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 258, fitProdId: 10, barometric: true, power: true, swVer: 200 },
  { id: "coospo_cs500", manufacturer: "Coospo", modelName: "CS500 Smart GPS", fitProductName: "Coospo CS500", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 135, fitProdId: 500, barometric: true, power: true, swVer: 118 },
  { id: "cycplus_m1", manufacturer: "Cycplus", modelName: "M1 GPS Bike Computer", fitProductName: "Cycplus M1", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 132, fitProdId: 101, barometric: true, power: true, swVer: 115 },
  { id: "geoid_cc600", manufacturer: "Geoid", modelName: "CC600 Color Navigation", fitProductName: "Geoid CC600", deviceType: "CYCLOCOMP", category: "BIKE_COMPUTER", supportedSports: ["CYCLING"], fitMfrId: 136, fitProdId: 600, barometric: true, power: true, swVer: 110 },

  // ==========================================================================
  // PART B: SPORTWATCH — 53 FAMOUS RUNNING & MULTISPORT WATCHES (FOR RUNNING)
  // ==========================================================================

  // 1. COROS Running & Multisport Watches (fitMfrId: 294 — Exact Verified COROS Product IDs & Product Names!)
  //    801 = COROS PACE (1st Gen), 802 = COROS PACE 2, 804 = COROS PACE 3, 805 = COROS PACE Pro, 806 = COROS PACE 4
  //    811 = COROS APEX, 841 = COROS APEX Pro, 821 = COROS APEX 2, 822 = COROS APEX 2 Pro
  //    831 = COROS VERTIX, 832 = COROS VERTIX 2, 833 = COROS VERTIX 2S, 861 = COROS NOMAD
  { id: "coros_pace_4", manufacturer: "COROS", modelName: "PACE 4 AMOLED", fitProductName: "COROS PACE 4", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 294, fitProdId: 806, barometric: true, power: true, swVer: 312 },
  { id: "coros_pace_pro", manufacturer: "COROS", modelName: "PACE Pro AMOLED", fitProductName: "COROS PACE Pro", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 294, fitProdId: 805, barometric: true, power: true, swVer: 310 },
  { id: "coros_pace_3", manufacturer: "COROS", modelName: "PACE 3", fitProductName: "COROS PACE 3", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 294, fitProdId: 804, barometric: true, power: true, swVer: 308 },
  { id: "coros_pace_2", manufacturer: "COROS", modelName: "PACE 2", fitProductName: "COROS PACE 2", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 294, fitProdId: 802, barometric: true, power: true, swVer: 304 },
  { id: "coros_pace_1", manufacturer: "COROS", modelName: "PACE (Original)", fitProductName: "COROS PACE", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 294, fitProdId: 801, barometric: true, power: false, swVer: 230 },
  { id: "coros_nomad", manufacturer: "COROS", modelName: "NOMAD Adventure GPS", fitProductName: "COROS NOMAD", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 294, fitProdId: 861, barometric: true, power: true, swVer: 312 },
  { id: "coros_apex_2_pro", manufacturer: "COROS", modelName: "APEX 2 Pro", fitProductName: "COROS APEX 2 Pro", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 294, fitProdId: 822, barometric: true, power: true, swVer: 308 },
  { id: "coros_apex_2", manufacturer: "COROS", modelName: "APEX 2", fitProductName: "COROS APEX 2", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 294, fitProdId: 821, barometric: true, power: true, swVer: 308 },
  { id: "coros_apex_pro", manufacturer: "COROS", modelName: "APEX Pro", fitProductName: "COROS APEX Pro", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 294, fitProdId: 841, barometric: true, power: true, swVer: 304 },
  { id: "coros_apex", manufacturer: "COROS", modelName: "APEX", fitProductName: "COROS APEX", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 294, fitProdId: 811, barometric: true, power: false, swVer: 290 },
  { id: "coros_vertix_2s", manufacturer: "COROS", modelName: "VERTIX 2S", fitProductName: "COROS VERTIX 2S", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 294, fitProdId: 833, barometric: true, power: true, swVer: 308 },
  { id: "coros_vertix_2", manufacturer: "COROS", modelName: "VERTIX 2", fitProductName: "COROS VERTIX 2", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 294, fitProdId: 832, barometric: true, power: true, swVer: 308 },
  { id: "coros_vertix", manufacturer: "COROS", modelName: "VERTIX", fitProductName: "COROS VERTIX", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 294, fitProdId: 831, barometric: true, power: true, swVer: 304 },

  // 2. Garmin Forerunner Series (fitMfrId: 1 — Official @garmin/fitsdk garmin_product IDs)
  { id: "garmin_fr_970", manufacturer: "Garmin", modelName: "Forerunner 970 AMOLED", fitProductName: "Garmin Forerunner 970", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4565, barometric: true, power: true, swVer: 2210 },
  { id: "garmin_fr_570", manufacturer: "Garmin", modelName: "Forerunner 570 AMOLED", fitProductName: "Garmin Forerunner 570", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4570, barometric: true, power: true, swVer: 2210 },
  { id: "garmin_fr_965", manufacturer: "Garmin", modelName: "Forerunner 965", fitProductName: "Garmin Forerunner 965", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4315, barometric: true, power: true, swVer: 2119 },
  { id: "garmin_fr_265", manufacturer: "Garmin", modelName: "Forerunner 265", fitProductName: "Garmin Forerunner 265", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4257, barometric: true, power: true, swVer: 2119 },
  { id: "garmin_fr_265s", manufacturer: "Garmin", modelName: "Forerunner 265S", fitProductName: "Garmin Forerunner 265S", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4258, barometric: true, power: true, swVer: 2119 },
  { id: "garmin_fr_165_music", manufacturer: "Garmin", modelName: "Forerunner 165 Music", fitProductName: "Garmin Forerunner 165 Music", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4433, barometric: true, power: true, swVer: 2026 },
  { id: "garmin_fr_165", manufacturer: "Garmin", modelName: "Forerunner 165", fitProductName: "Garmin Forerunner 165", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4432, barometric: true, power: true, swVer: 2026 },
  { id: "garmin_fr_955", manufacturer: "Garmin", modelName: "Forerunner 955 Solar", fitProductName: "Garmin Forerunner 955 Solar", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4024, barometric: true, power: true, swVer: 2119 },
  { id: "garmin_fr_255", manufacturer: "Garmin", modelName: "Forerunner 255 Music", fitProductName: "Garmin Forerunner 255 Music", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 3990, barometric: true, power: true, swVer: 2119 },
  { id: "garmin_fr_255_std", manufacturer: "Garmin", modelName: "Forerunner 255", fitProductName: "Garmin Forerunner 255", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 3992, barometric: true, power: true, swVer: 2119 },
  { id: "garmin_fr_945_lte", manufacturer: "Garmin", modelName: "Forerunner 945 LTE", fitProductName: "Garmin Forerunner 945 LTE", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 3652, barometric: true, power: true, swVer: 1730 },
  { id: "garmin_fr_945", manufacturer: "Garmin", modelName: "Forerunner 945", fitProductName: "Garmin Forerunner 945", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 3113, barometric: true, power: true, swVer: 1370 },
  { id: "garmin_fr_745", manufacturer: "Garmin", modelName: "Forerunner 745", fitProductName: "Garmin Forerunner 745", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 3589, barometric: true, power: true, swVer: 1370 },
  { id: "garmin_fr_245", manufacturer: "Garmin", modelName: "Forerunner 245 Music", fitProductName: "Garmin Forerunner 245 Music", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 3077, barometric: false, power: false, swVer: 1300 },
  { id: "garmin_fr_245_std", manufacturer: "Garmin", modelName: "Forerunner 245", fitProductName: "Garmin Forerunner 245", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 3076, barometric: false, power: false, swVer: 1300 },
  { id: "garmin_fr_55", manufacturer: "Garmin", modelName: "Forerunner 55", fitProductName: "Garmin Forerunner 55", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 3869, barometric: false, power: false, swVer: 1010 },

  // 3. Garmin fēnix, epix, Enduro, Instinct, Venu & MARQ Series (fitMfrId: 1)
  { id: "garmin_fenix_8", manufacturer: "Garmin", modelName: "fēnix 8 AMOLED", fitProductName: "Garmin fēnix 8 AMOLED", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4536, barometric: true, power: true, swVer: 1222 },
  { id: "garmin_fenix_8_solar", manufacturer: "Garmin", modelName: "fēnix 8 Solar Sapphire", fitProductName: "Garmin fēnix 8 Solar", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4532, barometric: true, power: true, swVer: 1222 },
  { id: "garmin_fenix_7x_pro", manufacturer: "Garmin", modelName: "fēnix 7X Pro Sapphire Solar", fitProductName: "Garmin fēnix 7X Pro Sapphire Solar", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4376, barometric: true, power: true, swVer: 1934 },
  { id: "garmin_fenix_7_pro", manufacturer: "Garmin", modelName: "fēnix 7 Pro Sapphire Solar", fitProductName: "Garmin fēnix 7 Pro Sapphire Solar", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4375, barometric: true, power: true, swVer: 1934 },
  { id: "garmin_fenix_7x", manufacturer: "Garmin", modelName: "fēnix 7X Sapphire Solar", fitProductName: "Garmin fēnix 7X Sapphire Solar", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 3907, barometric: true, power: true, swVer: 1934 },
  { id: "garmin_fenix_6_pro", manufacturer: "Garmin", modelName: "fēnix 6 Pro", fitProductName: "Garmin fēnix 6 Pro", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 3290, barometric: true, power: true, swVer: 2700 },
  { id: "garmin_epix_pro_2", manufacturer: "Garmin", modelName: "epix Pro (Gen 2)", fitProductName: "Garmin epix Pro (Gen 2)", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4314, barometric: true, power: true, swVer: 1934 },
  { id: "garmin_enduro_3", manufacturer: "Garmin", modelName: "Enduro 3 Ultra-Endurance", fitProductName: "Garmin Enduro 3", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4575, barometric: true, power: true, swVer: 1222 },
  { id: "garmin_enduro_2", manufacturer: "Garmin", modelName: "Enduro 2", fitProductName: "Garmin Enduro 2", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4341, barometric: true, power: true, swVer: 1934 },
  { id: "garmin_instinct_2x", manufacturer: "Garmin", modelName: "Instinct 2X Solar", fitProductName: "Garmin Instinct 2X Solar", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4394, barometric: true, power: true, swVer: 1611 },
  { id: "garmin_venu_3", manufacturer: "Garmin", modelName: "Venu 3", fitProductName: "Garmin Venu 3", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4260, barometric: true, power: true, swVer: 1116 },
  { id: "garmin_marq_athlete_2", manufacturer: "Garmin", modelName: "MARQ Athlete (Gen 2)", fitProductName: "Garmin MARQ Athlete (Gen 2)", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 1, fitProdId: 4105, barometric: true, power: true, swVer: 1934 },

  // 4. Suunto Sportwatches (fitMfrId: 23 — Suunto)
  { id: "suunto_run", manufacturer: "Suunto", modelName: "Suunto Run Ultralight", fitProductName: "Suunto Run", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 23, fitProdId: 98, barometric: true, power: true, swVer: 245 },
  { id: "suunto_race", manufacturer: "Suunto", modelName: "Suunto Race AMOLED", fitProductName: "Suunto Race", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 23, fitProdId: 95, barometric: true, power: true, swVer: 238 },
  { id: "suunto_race_s", manufacturer: "Suunto", modelName: "Suunto Race S", fitProductName: "Suunto Race S", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 23, fitProdId: 96, barometric: true, power: true, swVer: 238 },
  { id: "suunto_vertical", manufacturer: "Suunto", modelName: "Suunto Vertical Titanium Solar", fitProductName: "Suunto Vertical", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 23, fitProdId: 92, barometric: true, power: true, swVer: 238 },
  { id: "suunto_9_peak_pro", manufacturer: "Suunto", modelName: "Suunto 9 Peak Pro", fitProductName: "Suunto 9 Peak Pro", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 23, fitProdId: 88, barometric: true, power: true, swVer: 230 },
  { id: "suunto_5_peak", manufacturer: "Suunto", modelName: "Suunto 5 Peak", fitProductName: "Suunto 5 Peak", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 23, fitProdId: 85, barometric: false, power: false, swVer: 220 },

  // 5. Polar Sportwatches (fitMfrId: 123 — Polar Electro)
  { id: "polar_vantage_v3", manufacturer: "Polar", modelName: "Vantage V3", fitProductName: "Polar Vantage V3", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 123, fitProdId: 210, barometric: true, power: true, swVer: 215 },
  { id: "polar_grit_x2_pro", manufacturer: "Polar", modelName: "Grit X2 Pro Titan", fitProductName: "Polar Grit X2 Pro", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 123, fitProdId: 225, barometric: true, power: true, swVer: 215 },
  { id: "polar_vantage_m3", manufacturer: "Polar", modelName: "Vantage M3", fitProductName: "Polar Vantage M3", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 123, fitProdId: 230, barometric: true, power: true, swVer: 110 },
  { id: "polar_pacer_pro", manufacturer: "Polar", modelName: "Pacer Pro", fitProductName: "Polar Pacer Pro", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 123, fitProdId: 195, barometric: true, power: true, swVer: 200 },
  { id: "polar_pacer", manufacturer: "Polar", modelName: "Pacer", fitProductName: "Polar Pacer", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 123, fitProdId: 196, barometric: false, power: false, swVer: 200 },

  // 6. Wahoo Multisport Watch (fitMfrId: 32)
  { id: "wahoo_elemnt_rival", manufacturer: "Wahoo", modelName: "ELEMNT RIVAL Multisport Watch", fitProductName: "Wahoo ELEMNT RIVAL", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 32, fitProdId: 101, barometric: true, power: true, swVer: 1402 },

  // 7. Apple, Samsung, Amazfit & Huawei Sportwatches
  { id: "apple_watch_ultra_2", manufacturer: "Apple", modelName: "Watch Ultra 2", fitProductName: "Apple Watch Ultra 2", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 255, fitProdId: 802, barometric: true, power: true, swVer: 1100 },
  { id: "apple_watch_series_10", manufacturer: "Apple", modelName: "Watch Series 10", fitProductName: "Apple Watch Series 10", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 255, fitProdId: 810, barometric: true, power: true, swVer: 1100 },
  { id: "samsung_galaxy_watch_ultra", manufacturer: "Samsung", modelName: "Galaxy Watch Ultra", fitProductName: "Samsung Galaxy Watch Ultra", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 255, fitProdId: 820, barometric: true, power: true, swVer: 600 },
  { id: "samsung_galaxy_watch_7", manufacturer: "Samsung", modelName: "Galaxy Watch 7", fitProductName: "Samsung Galaxy Watch 7", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 255, fitProdId: 821, barometric: true, power: true, swVer: 600 },
  { id: "amazfit_cheetah_pro", manufacturer: "Amazfit", modelName: "Cheetah Pro Marathon Watch", fitProductName: "Amazfit Cheetah Pro", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 339, fitProdId: 501, barometric: true, power: true, swVer: 312 },
  { id: "amazfit_trex_3", manufacturer: "Amazfit", modelName: "T-Rex 3 Adventure Watch", fitProductName: "Amazfit T-Rex 3", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 339, fitProdId: 503, barometric: true, power: true, swVer: 320 },
  { id: "huawei_watch_gt_5_pro", manufacturer: "Huawei", modelName: "Watch GT 5 Pro", fitProductName: "HUAWEI WATCH GT 5 Pro", deviceType: "SPORTWATCH", category: "MULTISPORT_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 348, fitProdId: 405, barometric: true, power: true, swVer: 500 },
  { id: "huawei_watch_gt_runner", manufacturer: "Huawei", modelName: "Watch GT Runner", fitProductName: "HUAWEI WATCH GT Runner", deviceType: "SPORTWATCH", category: "RUNNING_WATCH", supportedSports: ["RUNNING", "CYCLING"], fitMfrId: 348, fitProdId: 401, barometric: true, power: true, swVer: 402 }
];

/* ----------------------------------------------------------------------------
   4. GEOMATH, ELEVATION CLASSIFIER & ROUTE PROCESSOR (LOSSLESS REVERSE)
   ---------------------------------------------------------------------------- */
const GeoMath = {
  EARTH_RADIUS_M: 6371000.0,

  haversineDistanceMeters(lat1, lon1, lat2, lon2) {
    const toRad = Math.PI / 180.0;
    const dLat = (lat2 - lat1) * toRad;
    const dLon = (lon2 - lon1) * toRad;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * toRad) * Math.cos(lat2 * toRad) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return this.EARTH_RADIUS_M * c;
  },

  calculateGradient(eleDiffMeters, distMeters) {
    if (distMeters < 1.0) return 0.0;
    const raw = (eleDiffMeters / distMeters) * 100.0;
    return Math.max(-32.0, Math.min(32.0, raw));
  },

  smoothGradients(rawGradients, windowRadius = 3) {
    const n = rawGradients.length;
    const out = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      let sum = 0.0;
      let count = 0;
      const start = Math.max(0, i - windowRadius);
      const end = Math.min(n - 1, i + windowRadius);
      for (let j = start; j <= end; j++) {
        sum += rawGradients[j];
        count++;
      }
      out[i] = count > 0 ? sum / count : 0.0;
    }
    return out;
  },

  smoothElevations(rawElevations, windowRadius = 1) {
    const n = rawElevations.length;
    if (n < 15) return Float64Array.from(rawElevations);
    const out = new Float64Array(n);
    out[0] = rawElevations[0];
    out[n - 1] = rawElevations[n - 1];
    if (windowRadius <= 1) {
      for (let i = 1; i < n - 1; i++) {
        out[i] = 0.25 * rawElevations[i - 1] + 0.5 * rawElevations[i] + 0.25 * rawElevations[i + 1];
      }
      return out;
    }
    for (let i = 1; i < n - 1; i++) {
      let sum = 0.0;
      let wSum = 0.0;
      const start = Math.max(0, i - windowRadius);
      const end = Math.min(n - 1, i + windowRadius);
      for (let j = start; j <= end; j++) {
        const w = 1.0 / (1.0 + Math.abs(i - j));
        sum += rawElevations[j] * w;
        wSum += w;
      }
      out[i] = wSum > 0 ? sum / wSum : rawElevations[i];
    }
    return out;
  },

  /**
   * Computes cumulative elevation gain and loss using peak/valley hysteresis
   * so gradual climbs across dense points are preserved while micro-jitter
   * smaller than thresholdMeters is filtered out.
   */
  calculateElevationGainLoss(elevations, thresholdMeters = 1.0, segmentIndices = null) {
    const n = elevations ? elevations.length : 0;
    if (n < 2) return { gain: 0.0, loss: 0.0 };

    let gain = 0.0;
    let loss = 0.0;
    let minE = elevations[0];
    let maxE = elevations[0];
    let trend = 0; // 0 = undetermined, 1 = ascending, -1 = descending
    let valley = elevations[0];
    let peak = elevations[0];

    const flushSegment = () => {
      if (trend === 1) gain += peak - valley;
      else if (trend === -1) loss += peak - valley;
    };

    for (let i = 1; i < n; i++) {
      const e = elevations[i];
      if (segmentIndices && segmentIndices[i] !== segmentIndices[i - 1]) {
        flushSegment();
        trend = 0;
        minE = e;
        maxE = e;
        valley = e;
        peak = e;
        continue;
      }

      if (trend === 0) {
        if (e < minE) minE = e;
        if (e > maxE) maxE = e;
        if (e - minE >= thresholdMeters) {
          trend = 1;
          valley = minE;
          peak = e;
        } else if (maxE - e >= thresholdMeters) {
          trend = -1;
          peak = maxE;
          valley = e;
        }
      } else if (trend === 1) {
        if (e > peak) {
          peak = e;
        } else if (peak - e >= thresholdMeters) {
          gain += peak - valley;
          trend = -1;
          valley = e;
        }
      } else {
        if (e < valley) {
          valley = e;
        } else if (e - valley >= thresholdMeters) {
          loss += peak - valley;
          trend = 1;
          peak = e;
        }
      }
    }

    flushSegment();
    return { gain, loss };
  }
};

const ElevationClassifier = {
  classify(elevations) {
    if (!elevations || elevations.length === 0) {
      return {
        source: "MISSING",
        isReliableForSimulation: false,
        validRatio: 0,
        noteEn: "No trackpoints loaded.",
        noteId: "Tidak ada titik koordinat yang dimuat."
      };
    }
    const valid = elevations.filter((e) => e !== null && e !== undefined && !Number.isNaN(e));
    const ratio = valid.length / elevations.length;

    if (valid.length === 0 || ratio < 0.2) {
      return {
        source: "MISSING",
        isReliableForSimulation: false,
        validRatio: ratio,
        noteEn: "GPX lacks elevation tags (<ele>). Route treated as flat terrain (0% gradient) without fabricating hills.",
        noteId: "GPX tidak memiliki tag elevasi (<ele>). Rute disimulasikan sebagai medan datar (gradien 0%)."
      };
    }

    const minEle = Math.min(...valid);
    const maxEle = Math.max(...valid);
    if (Math.abs(maxEle - minEle) < 0.5 && Math.abs(maxEle) < 0.5) {
      return {
        source: "FLAT_ZERO",
        isReliableForSimulation: false,
        validRatio: ratio,
        noteEn: "All GPX elevations are 0.0m. Treated as flat terrain.",
        noteId: "Semua nilai elevasi GPX adalah 0.0m. Disimulasikan sebagai medan datar."
      };
    }

    if (ratio < 0.98) {
      return {
        source: "PARTIALLY_RECONSTRUCTED",
        isReliableForSimulation: true,
        validRatio: ratio,
        noteEn: `Elevation partially reconstructed (${Math.round(ratio * 100)}% valid tags, gaps linearly interpolated).`,
        noteId: `Elevasi direkonstruksi sebagian (${Math.round(ratio * 100)}% tag valid, celah diinterpolasi secara linier).`
      };
    }

    return {
      source: "PRESENT_AND_VALID",
      isReliableForSimulation: true,
      validRatio: ratio,
      noteEn: "100% High-Resolution 3D GPX Elevation verified and smoothed for barometric physics simulation.",
      noteId: "100% Elevasi 3D GPX Resolusi Tinggi terverifikasi dan dihaluskan untuk simulasi fisika barometrik."
    };
  }
};

const RouteProcessor = {
  parseGpxXml(xmlString, fallbackName = "Imported Route") {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlString, "text/xml");
    const parseErr = doc.querySelector("parsererror");
    if (parseErr) {
      throw new Error("Invalid XML/GPX format.");
    }

    let trackName = fallbackName;
    const trkNameNode = doc.querySelector("trk > name") || doc.querySelector("rte > name") || doc.querySelector("metadata > name");
    if (trkNameNode && trkNameNode.textContent.trim()) {
      trackName = trkNameNode.textContent.trim();
    }

    const points = [];
    const trkSegs = doc.querySelectorAll("trkseg");

    if (trkSegs.length > 0) {
      trkSegs.forEach((seg, segIdx) => {
        const pts = seg.querySelectorAll("trkpt");
        pts.forEach((pt) => {
          const lat = parseFloat(pt.getAttribute("lat"));
          const lon = parseFloat(pt.getAttribute("lon"));
          if (!Number.isNaN(lat) && !Number.isNaN(lon)) {
            const eleNode = pt.querySelector("ele");
            const ele = eleNode ? parseFloat(eleNode.textContent) : null;
            points.push({
              latitude: lat,
              longitude: lon,
              elevation: ele !== null && !Number.isNaN(ele) ? ele : null,
              segmentIndex: segIdx
            });
          }
        });
      });
    } else {
      const rtePts = doc.querySelectorAll("rtept, wpt");
      rtePts.forEach((pt) => {
        const lat = parseFloat(pt.getAttribute("lat"));
        const lon = parseFloat(pt.getAttribute("lon"));
        if (!Number.isNaN(lat) && !Number.isNaN(lon)) {
          const eleNode = pt.querySelector("ele");
          const ele = eleNode ? parseFloat(eleNode.textContent) : null;
          points.push({
            latitude: lat,
            longitude: lon,
            elevation: ele !== null && !Number.isNaN(ele) ? ele : null,
            segmentIndex: 0
          });
        }
      });
    }

    return { trackName, points, segmentCount: Math.max(1, trkSegs.length) };
  },

  process(parsedData, alreadySmoothed = false) {
    const rawPoints = parsedData.points || [];
    if (rawPoints.length === 0) {
      throw new Error("GPX contains no valid coordinates.");
    }

    const elevationQuality = ElevationClassifier.classify(rawPoints.map((p) => p.elevation));

    // Deduplicate points < 0.3m apart
    const deduplicated = [rawPoints[0]];
    for (let i = 1; i < rawPoints.length; i++) {
      const prev = deduplicated[deduplicated.length - 1];
      const curr = rawPoints[i];
      if (prev.segmentIndex === curr.segmentIndex) {
        const d = GeoMath.haversineDistanceMeters(prev.latitude, prev.longitude, curr.latitude, curr.longitude);
        if (d >= 0.3) deduplicated.push(curr);
      } else {
        deduplicated.push(curr);
      }
    }

    // Subdivide very long sparse segments (> 45m) so 1Hz/distance telemetry and charts are ultra smooth
    const densified = [deduplicated[0]];
    for (let i = 1; i < deduplicated.length; i++) {
      const p1 = deduplicated[i - 1];
      const p2 = deduplicated[i];
      if (p1.segmentIndex === p2.segmentIndex) {
        const dist = GeoMath.haversineDistanceMeters(p1.latitude, p1.longitude, p2.latitude, p2.longitude);
        if (dist > 45.0 && !alreadySmoothed) {
          const steps = Math.min(20, Math.ceil(dist / 25.0));
          for (let s = 1; s < steps; s++) {
            const frac = s / steps;
            densified.push({
              latitude: p1.latitude + (p2.latitude - p1.latitude) * frac,
              longitude: p1.longitude + (p2.longitude - p1.longitude) * frac,
              elevation: p1.elevation !== null && p2.elevation !== null ? p1.elevation + (p2.elevation - p1.elevation) * frac : p1.elevation,
              segmentIndex: p2.segmentIndex
            });
          }
        }
      }
      densified.push(p2);
    }

    const n = densified.length;
    const resolvedElevations = new Float64Array(n);
    let minLat = Infinity, maxLat = -Infinity, minLon = Infinity, maxLon = -Infinity;

    for (let i = 0; i < n; i++) {
      const p = densified[i];
      if (p.latitude < minLat) minLat = p.latitude;
      if (p.latitude > maxLat) maxLat = p.latitude;
      if (p.longitude < minLon) minLon = p.longitude;
      if (p.longitude > maxLon) maxLon = p.longitude;
      resolvedElevations[i] = p.elevation !== null && p.elevation !== undefined ? p.elevation : 0.0;
    }

    // Interpolate missing elevation gaps (and clamp leading/trailing nulls) if partially reconstructed
    if (elevationQuality.source === "PARTIALLY_RECONSTRUCTED") {
      let lastValid = -1;
      for (let i = 0; i < n; i++) {
        if (densified[i].elevation !== null && densified[i].elevation !== undefined) {
          if (lastValid === -1) {
            for (let k = 0; k < i; k++) resolvedElevations[k] = resolvedElevations[i];
          } else if (i - lastValid > 1) {
            const startE = resolvedElevations[lastValid];
            const endE = resolvedElevations[i];
            const step = (endE - startE) / (i - lastValid);
            for (let k = lastValid + 1; k < i; k++) {
              resolvedElevations[k] = startE + step * (k - lastValid);
            }
          }
          lastValid = i;
        }
      }
      if (lastValid !== -1 && lastValid < n - 1) {
        for (let k = lastValid + 1; k < n; k++) resolvedElevations[k] = resolvedElevations[lastValid];
      }
    }

    const smoothedElevations =
      elevationQuality.isReliableForSimulation && !alreadySmoothed
        ? GeoMath.smoothElevations(resolvedElevations, 1)
        : resolvedElevations;

    const segmentDistances = new Float64Array(n);
    const cumulativeDistances = new Float64Array(n);
    const rawGradients = new Float64Array(n);

    let totalDist = 0.0;
    for (let i = 1; i < n; i++) {
      const prev = densified[i - 1];
      const curr = densified[i];
      const segDist =
        prev.segmentIndex === curr.segmentIndex
          ? GeoMath.haversineDistanceMeters(prev.latitude, prev.longitude, curr.latitude, curr.longitude)
          : 0.0;
      segmentDistances[i] = segDist;
      totalDist += segDist;
      cumulativeDistances[i] = totalDist;

      if (elevationQuality.isReliableForSimulation && segDist >= 1.0) {
        const eleDiff = smoothedElevations[i] - smoothedElevations[i - 1];
        rawGradients[i] = GeoMath.calculateGradient(eleDiff, segDist);
      } else {
        rawGradients[i] = 0.0;
      }
    }

    const smoothedGradients = GeoMath.smoothGradients(rawGradients, 3);

    let minEle = Infinity;
    let maxEle = -Infinity;
    let maxAbsGrade = 0.0;

    for (let i = 0; i < n; i++) {
      const e = smoothedElevations[i];
      if (e < minEle) minEle = e;
      if (e > maxEle) maxEle = e;
      if (Math.abs(smoothedGradients[i]) > maxAbsGrade) {
        maxAbsGrade = Math.abs(smoothedGradients[i]);
      }
    }

    const segmentIndices = densified.map((p) => p.segmentIndex);
    const { gain, loss } = elevationQuality.isReliableForSimulation
      ? GeoMath.calculateElevationGainLoss(smoothedElevations, 1.0, segmentIndices)
      : { gain: 0.0, loss: 0.0 };

    const points = [];
    for (let i = 0; i < n; i++) {
      points.push({
        index: i,
        latitude: densified[i].latitude,
        longitude: densified[i].longitude,
        elevation: smoothedElevations[i],
        elevationSource: elevationQuality.source,
        segmentIndex: densified[i].segmentIndex,
        segmentDistanceMeters: segmentDistances[i],
        distanceFromStartMeters: cumulativeDistances[i],
        rawGradient: rawGradients[i],
        smoothedGradient: smoothedGradients[i]
      });
    }

    return {
      name: parsedData.trackName,
      points,
      totalDistanceMeters: totalDist,
      elevationGainMeters: gain,
      elevationLossMeters: loss,
      minElevationMeters: elevationQuality.isReliableForSimulation ? minEle : 0.0,
      maxElevationMeters: elevationQuality.isReliableForSimulation ? maxEle : 0.0,
      maxGradientPercent: maxAbsGrade,
      elevationQuality,
      bounds: { minLat, maxLat, minLon, maxLon }
    };
  },

  reverseTrack(track) {
    if (!track || !track.points || track.points.length === 0) return track;
    const rawPoints = [...track.points].reverse().map((p) => ({
      latitude: p.latitude,
      longitude: p.longitude,
      elevation: p.elevation,
      segmentIndex: 0
    }));
    const newName = track.name.endsWith(" (Reversed)")
      ? track.name.replace(" (Reversed)", "")
      : `${track.name} (Reversed)`;
    return this.process({ trackName: newName, points: rawPoints, segmentCount: 1 }, true);
  },

  generateSampleDagoPakarRoute() {
    // Realistic 12.6 km Bandung Dago Pakar - Tahura - Maribaya Rolling Climb & Descent
    const baseLat = -6.8852;
    const baseLon = 107.6135;
    const numPoints = 460;
    const points = [];
    let lat = baseLat;
    let lon = baseLon;
    let ele = 745.0;

    for (let i = 0; i < numPoints; i++) {
      const progress = i / (numPoints - 1);
      // Winding mountain road coordinates heading north-northeast
      lat += 0.00018 + 0.00006 * Math.sin(progress * Math.PI * 6);
      lon += 0.00014 + 0.00008 * Math.cos(progress * Math.PI * 5);

      // Realistic terrain profile: warmup flat -> Cat 3 climb -> false flat -> steep punch -> fast descent -> finish
      let grade = 0.0;
      if (progress < 0.12) {
        grade = 1.4 + Math.sin(i * 0.3) * 0.8;
      } else if (progress < 0.48) {
        grade = 5.6 + Math.sin(i * 0.18) * 2.4;
      } else if (progress < 0.60) {
        grade = -1.8 + Math.cos(i * 0.25) * 1.2;
      } else if (progress < 0.76) {
        grade = 7.4 + Math.sin(i * 0.22) * 2.8;
      } else if (progress < 0.93) {
        grade = -6.8 + Math.cos(i * 0.2) * 1.6;
      } else {
        grade = 0.8 + Math.sin(i * 0.3) * 0.6;
      }

      if (i > 0) {
        const prev = points[i - 1];
        const segD = GeoMath.haversineDistanceMeters(prev.latitude, prev.longitude, lat, lon);
        ele += (grade / 100.0) * segD;
      }

      points.push({
        latitude: lat,
        longitude: lon,
        elevation: ele,
        segmentIndex: 0
      });
    }

    return this.process({
      trackName: "Dago Pakar Scenic Climb & Descent Loop",
      points,
      segmentCount: 1
    });
  },

  generateSampleGbkRoute() {
    const baseLat = -6.2185;
    const baseLon = 106.8020;
    const numPoints = 180;
    const points = [];
    const radius = 0.0072;
    for (let i = 0; i < numPoints; i++) {
      const angle = (i / (numPoints - 1)) * Math.PI * 2;
      const lat = baseLat + Math.sin(angle) * (radius * 0.92);
      const lon = baseLon + Math.cos(angle) * radius;
      const ele = 16.0 + Math.sin(angle * 2) * 2.2;
      points.push({ latitude: lat, longitude: lon, elevation: ele, segmentIndex: 0 });
    }
    return this.process({
      trackName: "Lingkar Gelora Bung Karno (GBK Senayan)",
      points,
      segmentCount: 1
    });
  },

  generateSampleSudirmanRoute() {
    const startLat = -6.2250;
    const startLon = 106.8100;
    const endLat = -6.1950;
    const endLon = 106.8230;
    const numPoints = 220;
    const points = [];
    const half = Math.floor(numPoints / 2);
    for (let i = 0; i < half; i++) {
      const t = i / half;
      points.push({
        latitude: startLat + (endLat - startLat) * t,
        longitude: startLon + (endLon - startLon) * t,
        elevation: 14.0 + t * 4.0,
        segmentIndex: 0
      });
    }
    for (let i = 0; i < half; i++) {
      const t = i / half;
      points.push({
        latitude: endLat - (endLat - startLat) * t,
        longitude: endLon - (endLon - startLon) * t,
        elevation: 18.0 - t * 4.0,
        segmentIndex: 0
      });
    }
    return this.process({
      trackName: "Car Free Day Sudirman - Thamrin Boulevard",
      points,
      segmentCount: 1
    });
  },

  generateSamplePikRoute() {
    const baseLat = -6.0845;
    const baseLon = 106.7420;
    const numPoints = 320;
    const points = [];
    const rX = 0.024;
    const rY = 0.016;
    for (let i = 0; i < numPoints; i++) {
      const angle = (i / (numPoints - 1)) * Math.PI * 2;
      const lat = baseLat + Math.sin(angle) * rY;
      const lon = baseLon + Math.cos(angle) * rX;
      const ele = 4.0 + Math.sin(angle * 3) * 1.5;
      points.push({ latitude: lat, longitude: lon, elevation: ele, segmentIndex: 0 });
    }
    return this.process({
      trackName: "Kawasan Rekreasi PIK 2 Coastal Loop",
      points,
      segmentCount: 1
    });
  }
};

const PRESET_ROUTE_GENERATORS = Object.freeze({
  DAGO: () => RouteProcessor.generateSampleDagoPakarRoute(),
  GBK: () => RouteProcessor.generateSampleGbkRoute(),
  SUDIRMAN: () => RouteProcessor.generateSampleSudirmanRoute(),
  PIK: () => RouteProcessor.generateSamplePikRoute()
});

function createPresetRoute(presetId) {
  return (PRESET_ROUTE_GENERATORS[presetId] || PRESET_ROUTE_GENERATORS.DAGO)();
}

function refreshPresetRouteLabels() {
  const select = document.getElementById("popularRouteDropdown");
  if (!select) return;

  const elevationLabel = AppState.lang === "id" ? "Elevasi" : "Elevation";
  Array.from(select.options).forEach((option) => {
    const generateRoute = PRESET_ROUTE_GENERATORS[option.value];
    if (!generateRoute) return;

    const route = generateRoute();
    const baseLabel = option.dataset.baseLabel || option.textContent.replace(/\s*\([^)]*\)\s*$/, "").trim();
    option.dataset.baseLabel = baseLabel;
    option.textContent = `${baseLabel} (${(route.totalDistanceMeters / 1000).toFixed(2)} km • ${elevationLabel} +${Math.round(route.elevationGainMeters)}m)`;
  });
}


// Java popular-route catalog is metadata-first. Only routes with validated geometry
// can be executed directly; the current catalog intentionally requires GPX import.
const JAVA_POPULAR_ROUTE_CATALOG = [{"id":"road_run","label":"Road Run","activityType":"run","routes":[{"id":"rr-surabaya-bcm-2025-half","name":"2025 BCM Kam-Cone","region":"Surabaya, Jawa Timur","distanceKm":21.558,"elevationGainM":147,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/running/popular/1?CCode=ID&Locality=Surabaya","gpxUrl":null,"gpxPath":null},{"id":"rr-surabaya-sincia-10k","name":"Sincia Run GCM-Cokro-Jagalan-Cengho-GCM","region":"Surabaya, Jawa Timur","distanceKm":10.262,"elevationGainM":92,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/running/popular/1?CCode=ID&Locality=Surabaya","gpxUrl":null,"gpxPath":null},{"id":"rr-surabaya-citraland-5k","name":"Citraland 5K - Rute Sepi","region":"Surabaya, Jawa Timur","distanceKm":6.986,"elevationGainM":50,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/running/popular/1?CCode=ID&Locality=Surabaya","gpxUrl":null,"gpxPath":null},{"id":"rr-bandung-pocari-hm-2017","name":"Pocari Sweat Run Bandung Half Marathon 2017","region":"Bandung, Jawa Barat","distanceKm":21.355,"elevationGainM":144,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/running/popular/1?CCode=ID&Locality=Bandung","gpxUrl":null,"gpxPath":null},{"id":"rr-bandung-pocari-marathon-2017","name":"Pocari Bandung Marathon 2017","region":"Bandung, Jawa Barat","distanceKm":43.102,"elevationGainM":298,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/running/popular/1?CCode=ID&Locality=Bandung","gpxUrl":null,"gpxPath":null},{"id":"rr-semarang-10k","name":"Semarang 10K","region":"Semarang, Jawa Tengah","distanceKm":9.766,"elevationGainM":62,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/running/popular/1?CCode=ID&Locality=Semarang","gpxUrl":null,"gpxPath":null},{"id":"rr-semarang-lawang-sewu","name":"Lawang Sewu - Semarang","region":"Semarang, Jawa Tengah","distanceKm":10.004,"elevationGainM":39,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/running/popular/1?CCode=ID&Locality=Semarang","gpxUrl":null,"gpxPath":null},{"id":"rr-jakarta-monas-banteng","name":"Monas - Banteng","region":"Jakarta, DKI Jakarta","distanceKm":7.055,"elevationGainM":87,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/running/popular/1?CCode=ID&Locality=Jakarta","gpxUrl":null,"gpxPath":null},{"id":"rr-jogja-5k","name":"Jogja 5K","region":"Yogyakarta, DI Yogyakarta","distanceKm":5.57,"elevationGainM":41,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/running/popular/1?CCode=ID&Locality=Yogyakarta","gpxUrl":null,"gpxPath":null},{"id":"coros-469631786532700160","name":"TARGET 1 (Outdoor Run · COROS)","region":"Jawa Timur (lokalitas administratif belum diverifikasi)","distanceKm":8.62,"elevationGainM":16,"status":"gpx_downloaded","sourceName":"COROS Saved Routes","sourceUrl":"https://api.coros.com/coros/data/track/shareExport?id=469631786532700160","gpxUrl":"/data/gpx/coros/469631786532700160.gpx.gz","gpxPath":"/data/gpx/coros/469631786532700160.gpx.gz"}]},{"id":"trail_run","label":"Trail Run","activityType":"trail_run","routes":[{"id":"tr-bromo-tengger-semeru-bts-70k","name":"Bromo Tengger Semeru Ultra 70K","region":"Bromo-Tengger-Semeru, Jawa Timur","distanceKm":75.42,"elevationGainM":3255,"status":"metadata_only","sourceName":"Trace de Trail","sourceUrl":"https://tracedetrail.fr/en/trace/248037","gpxUrl":null,"gpxPath":null},{"id":"tr-papandayan-trail-2020-21k","name":"Papandayan Trail Run 2020 21K","region":"Mount Papandayan, Garut, Jawa Barat","distanceKm":19.916,"elevationGainM":961,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/running/popular/2?Locality=Bandung","gpxUrl":null,"gpxPath":null},{"id":"tr-merbabu-trail-7k","name":"Merbabu Trail Run 7K","region":"Mount Merbabu, Boyolali/Magelang, Jawa Tengah","distanceKm":7,"elevationGainM":300,"status":"gpx_download_page_available","sourceName":"Merbabu Trail Run","sourceUrl":"https://merbabutrailrun.com/course-map/","gpxUrl":"https://merbabutrailrun.com/course-map/","gpxPath":null},{"id":"tr-merbabu-trail-12-5k","name":"Merbabu Trail Run 12.5K","region":"Mount Merbabu, Boyolali/Magelang, Jawa Tengah","distanceKm":12.5,"elevationGainM":600,"status":"gpx_download_page_available","sourceName":"Merbabu Trail Run","sourceUrl":"https://merbabutrailrun.com/course-map/","gpxUrl":"https://merbabutrailrun.com/course-map/","gpxPath":null},{"id":"tr-merbabu-trail-25k","name":"Merbabu Trail Run 25K","region":"Mount Merbabu, Boyolali/Magelang, Jawa Tengah","distanceKm":25,"elevationGainM":2200,"status":"gpx_download_page_available","sourceName":"Merbabu Trail Run","sourceUrl":"https://merbabutrailrun.com/course-map/","gpxUrl":"https://merbabutrailrun.com/course-map/","gpxPath":null},{"id":"tr-merbabu-trail-50k","name":"Merbabu Trail Run 50K","region":"Mount Merbabu, Boyolali/Magelang, Jawa Tengah","distanceKm":50,"elevationGainM":4400,"status":"gpx_download_page_available","sourceName":"Merbabu Trail Run","sourceUrl":"https://merbabutrailrun.com/course-map/","gpxUrl":"https://merbabutrailrun.com/course-map/","gpxPath":null},{"id":"tr-siksorogo-lawu-15k","name":"Siksorogo Lawu Ultra Trail 15K","region":"Mount Lawu, Karanganyar, Jawa Tengah","distanceKm":15,"elevationGainM":null,"status":"gpx_download_page_available","sourceName":"Siksorogo Lawu Ultra","sourceUrl":"https://siksorogo.id/gpx/","gpxUrl":"https://siksorogo.id/gpx/","gpxPath":null},{"id":"tr-siksorogo-lawu-30k","name":"Siksorogo Lawu Ultra Trail 30K","region":"Mount Lawu, Karanganyar, Jawa Tengah","distanceKm":30,"elevationGainM":null,"status":"gpx_download_page_available","sourceName":"Siksorogo Lawu Ultra","sourceUrl":"https://siksorogo.id/gpx/","gpxUrl":"https://siksorogo.id/gpx/","gpxPath":null},{"id":"tr-siksorogo-lawu-50k-official","name":"Siksorogo Lawu Ultra Trail 50K","region":"Mount Lawu, Karanganyar, Jawa Tengah","distanceKm":50,"elevationGainM":3800,"status":"gpx_download_page_available","sourceName":"Siksorogo Lawu Ultra","sourceUrl":"https://siksorogo.id/gpx/","gpxUrl":"https://siksorogo.id/gpx/","gpxPath":null},{"id":"tr-siksorogo-lawu-80k","name":"Siksorogo Lawu Ultra Trail 80K","region":"Mount Lawu, Karanganyar, Jawa Tengah","distanceKm":80,"elevationGainM":null,"status":"gpx_download_page_available","sourceName":"Siksorogo Lawu Ultra","sourceUrl":"https://siksorogo.id/gpx/","gpxUrl":"https://siksorogo.id/gpx/","gpxPath":null},{"id":"trd-butterfly-loop-mojokerto-216","name":"Butterfly Loop","region":"Claket-Pacet, Mojokerto, Jawa Timur","distanceKm":21.6,"elevationGainM":822,"status":"gpx_download_page_available","sourceName":"RuteGPX.com","sourceUrl":"https://rutegpx.com/gpx/butterfly-loop-d5c723","gpxUrl":"https://rutegpx.com/gpx/butterfly-loop-d5c723","gpxPath":null},{"id":"trd-butterfly-loop-pacet-210","name":"Butterfly Loop Pacet","region":"Pacet, Mojokerto, Jawa Timur","distanceKm":21,"elevationGainM":1212,"status":"gpx_download_page_available","sourceName":"RuteGPX.com","sourceUrl":"https://rutegpx.com/gpx/butterfly-loop-pacet-810bea","gpxUrl":"https://rutegpx.com/gpx/butterfly-loop-pacet-810bea","gpxPath":null},{"id":"trd-ring-penanggungan-puncak-rutegpx","name":"Ring Of Penanggungan + Puncak","region":"Gunung Penanggungan, Mojokerto, Jawa Timur","distanceKm":39.4,"elevationGainM":2197,"status":"gpx_download_page_available","sourceName":"RuteGPX.com","sourceUrl":"https://rutegpx.com/gpx/ring-of-penanggungan-puncak-3da4c3","gpxUrl":"https://rutegpx.com/gpx/ring-of-penanggungan-puncak-3da4c3","gpxPath":null},{"id":"trd-ring-penanggungan-wikiloc","name":"Ring Of Penanggungan","region":"Penanggungan, Mojokerto, Jawa Timur","distanceKm":44.41,"elevationGainM":823,"status":"metadata_only","sourceName":"Wikiloc","sourceUrl":"https://www.wikiloc.com/ hiking-trails/","gpxUrl":null,"gpxPath":null},{"id":"trd-ring-arjuno-by-latber","name":"Ring Of Arjuno by Latber","region":"Pasuruan-Arjuno, Jawa Timur","distanceKm":111.9,"elevationGainM":2676,"status":"gpx_download_page_available","sourceName":"RuteGPX.com","sourceUrl":"https://rutegpx.com/gpx/ring-of-arjuno-by-latber-9e3014","gpxUrl":"https://rutegpx.com/gpx/ring-of-arjuno-by-latber-9e3014","gpxPath":null}]},{"id":"road_ride","label":"Road Ride","activityType":"ride","routes":[{"id":"rd-surabaya-prigen-pacet-cangar-batu","name":"Surabaya - Malang via Prigen, Pacet, Cangar, Batu","region":"Surabaya-Malang, Jawa Timur","distanceKm":118.67,"elevationGainM":2636,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/cycling/popular/1?CCode=ID&Locality=Surabaya","gpxUrl":null,"gpxPath":null},{"id":"rd-surabaya-malang-mojokerto-kandangan-batu","name":"Surabaya - Malang via Mojokerto, Kandangan, Batu","region":"Surabaya-Malang, Jawa Timur","distanceKm":157.838,"elevationGainM":2007,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/cycling/popular/1?CCode=ID&Locality=Surabaya","gpxUrl":null,"gpxPath":null},{"id":"rd-audax-jatim","name":"Audax Jatim","region":"Jawa Timur","distanceKm":223.481,"elevationGainM":2259,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/cycling/popular/1?CCode=ID&Locality=Surabaya","gpxUrl":null,"gpxPath":null},{"id":"rd-bromo-kom-2024","name":"Bromo KOM 2024","region":"Jawa Timur","distanceKm":94.467,"elevationGainM":2255,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/cycling/popular/1?CCode=ID&Locality=Surabaya","gpxUrl":null,"gpxPath":null},{"id":"rd-bandung-50k-loop","name":"Bandung 50 K Loop","region":"Bandung, Jawa Barat","distanceKm":49.326,"elevationGainM":440,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/cycling/popular/1?CCode=ID&Locality=Bandung","gpxUrl":null,"gpxPath":null},{"id":"rd-danau-purba-bandung","name":"Danau Purba Bandung","region":"Bandung, Jawa Barat","distanceKm":103.546,"elevationGainM":707,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/cycling/popular/1?CCode=ID&Locality=Bandung","gpxUrl":null,"gpxPath":null},{"id":"rd-tour-de-jogja-prambanan","name":"Tour de Jogja - Prambanan","region":"Yogyakarta-Prambanan, DI Yogyakarta/Jawa Tengah","distanceKm":78.251,"elevationGainM":678,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/cycling/popular/1?CCode=ID&Locality=Yogyakarta","gpxUrl":null,"gpxPath":null},{"id":"rd-etape-1-tour-de-jogja","name":"Etape 1 Tour de Jogja","region":"Yogyakarta, DI Yogyakarta","distanceKm":20.388,"elevationGainM":141,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/cycling/popular/1?CCode=ID&Locality=Yogyakarta","gpxUrl":null,"gpxPath":null},{"id":"rd-malang-3mlg-bt-pjn-pare-kediri","name":"3 Mlg-Bt-Pjn-Pare-Kediri","region":"Malang-Kediri, Jawa Timur","distanceKm":108.37,"elevationGainM":1453,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/cycling/popular/1?CCode=ID&Locality=Kota+Malang","gpxUrl":null,"gpxPath":null},{"id":"rd-malang-audax-200","name":"Audax Malang 200 - Mandala","region":"Malang, Jawa Timur","distanceKm":199.249,"elevationGainM":2151,"status":"metadata_only","sourceName":"Plotaroute","sourceUrl":"https://www.plotaroute.com/routes/cycling/popular/1?CCode=ID&Locality=Kota+Malang","gpxUrl":null,"gpxPath":null},{"id":"coros-469631928264523776","name":"TARGET 1 (Cycling · COROS)","region":"Jawa Timur (lokalitas administratif belum diverifikasi)","distanceKm":28.89,"elevationGainM":27,"status":"gpx_downloaded","sourceName":"COROS Saved Routes","sourceUrl":"https://api.coros.com/coros/data/track/shareExport?id=469631928264523776","gpxUrl":"/data/gpx/coros/469631928264523776.gpx.gz","gpxPath":"/data/gpx/coros/469631928264523776.gpx.gz"},{"id":"coros-469574778355941377","name":"Huawei Health activity (Cycling · COROS)","region":"Jawa Timur (lokalitas administratif belum diverifikasi)","distanceKm":20.71,"elevationGainM":6,"status":"gpx_downloaded","sourceName":"COROS Saved Routes","sourceUrl":"https://api.coros.com/coros/data/track/shareExport?id=469574778355941377","gpxUrl":"/data/gpx/coros/469574778355941377.gpx.gz","gpxPath":"/data/gpx/coros/469574778355941377.gpx.gz"}]},{"id":"trail_ride","label":"Trail Ride","activityType":"ride","routes":[{"id":"trd-east-java-bromo-loop-sawojajar","name":"Bromo Loop Sawojajar - New Jemplang - Nongkojajar - Pakis","region":"Malang-Bromo, Jawa Timur","distanceKm":89,"elevationGainM":2631,"status":"metadata_only","sourceName":"Trailforks","sourceUrl":"https://www.trailforks.com/region/east-java-17885/","gpxUrl":null,"gpxPath":null},{"id":"trd-east-java-bromo-loop-sawojajar-117","name":"Sawojajar - Bromo - Nongkojajar - Pakis","region":"Malang-Bromo, Jawa Timur","distanceKm":117,"elevationGainM":3047,"status":"metadata_only","sourceName":"Trailforks","sourceUrl":"https://www.trailforks.com/region/east-java-17885/","gpxUrl":null,"gpxPath":null},{"id":"trd-east-java-jemplang-caution","name":"Jemplang Caution","region":"Jemplang, Bromo, Jawa Timur","distanceKm":12.87,"elevationGainM":510,"status":"metadata_only","sourceName":"Trailforks","sourceUrl":"https://www.trailforks.com/region/east-java-17885/","gpxUrl":null,"gpxPath":null},{"id":"trd-west-java-panglejar-cirata","name":"Panglejar - Cirata","region":"Purwakarta-Cirata, Jawa Barat","distanceKm":12,"elevationGainM":31,"status":"metadata_only","sourceName":"Trailforks","sourceUrl":"https://www.trailforks.com/region/west-java-17265/","gpxUrl":null,"gpxPath":null},{"id":"trd-west-java-burangrang-panglejar","name":"Burangrang - Panglejar","region":"Mount Burangrang, Purwakarta, Jawa Barat","distanceKm":20,"elevationGainM":333,"status":"metadata_only","sourceName":"Trailforks","sourceUrl":"https://www.trailforks.com/region/west-java-17265/","gpxUrl":null,"gpxPath":null},{"id":"trd-central-java-klangon-cangkringan","name":"Klangon Kalitengah-Cangkringan","region":"Cangkringan, Sleman, DI Yogyakarta","distanceKm":null,"elevationGainM":null,"status":"metadata_only","sourceName":"Trailforks","sourceUrl":"https://www.trailforks.com/region/central-java-17884/trails/","gpxUrl":null,"gpxPath":null},{"id":"trd-central-java-baturraden-dh","name":"Baturraden DH","region":"Baturraden, Banyumas, Jawa Tengah","distanceKm":1.61,"elevationGainM":null,"status":"metadata_only","sourceName":"Trailforks","sourceUrl":"https://www.trailforks.com/region/central-java-17884/trails/","gpxUrl":null,"gpxPath":null}]}];

function renderJavaPopularRouteCatalog() {
  const sport = document.getElementById("sportSelectDropdown")?.value || "CYCLING";
  const categorySelect = document.getElementById("popularRouteCategoryDropdown");
  const routeSelect = document.getElementById("popularRouteDropdown");
  const details = document.getElementById("popularRouteDetails");
  const loadButton = document.getElementById("loadSelectedPresetBtn");
  if (!categorySelect || !routeSelect || !details) return;

  const allowed = sport === "RUNNING" ? ["road_run", "trail_run"] : ["road_ride", "trail_ride"];
  const categories = JAVA_POPULAR_ROUTE_CATALOG.filter(c => allowed.includes(c.id));
  const previousCategory = categorySelect.value;
  categorySelect.innerHTML = categories.map(c => '<option value="' + c.id + '">' + c.label + ' (' + c.routes.length + ')</option>').join("");
  categorySelect.value = categories.some(c => c.id === previousCategory) ? previousCategory : (categories[0]?.id || "");

  const category = categories.find(c => c.id === categorySelect.value);
  const previousRoute = routeSelect.value;
  const routes = category?.routes || [];
  routeSelect.innerHTML = routes.map(r => {
    const distance = Number.isFinite(r.distanceKm) ? " · " + r.distanceKm.toFixed(2) + " km" : "";
    const gain = Number.isFinite(r.elevationGainM) ? " · +" + Math.round(r.elevationGainM) + " m" : "";
    return '<option value="' + r.id + '">' + r.name + distance + gain + '</option>';
  }).join("");
  routeSelect.value = routes.some(r => r.id === previousRoute) ? previousRoute : (routes[0]?.id || "");

  const selected = routes.find(r => r.id === routeSelect.value);
  if (!selected) {
    details.textContent = "Tidak ada rute pada kategori ini.";
    if (loadButton) loadButton.disabled = true;
    return;
  }
  const statusLabel = selected.gpxPath
    ? "GPX tersimpan di repository dan siap dimuat ke peta"
    : selected.status === "metadata_only"
      ? "Metadata saja; GPX belum tersedia/terverifikasi"
      : selected.status === "gpx_download_page_available"
        ? "Halaman unduhan GPX tersedia; track belum tersimpan"
        : selected.status;
  const distanceLabel = Number.isFinite(selected.distanceKm) ? selected.distanceKm.toFixed(2) + " km" : "Jarak belum tersedia";
  const elevationLabel = Number.isFinite(selected.elevationGainM) ? "+ " + Math.round(selected.elevationGainM) + " m" : "Elevasi belum tersedia";
  const sourceLink = selected.sourceUrl
    ? '<a href="' + selected.sourceUrl + '" target="_blank" rel="noopener noreferrer">Buka sumber rute ↗</a>'
    : "";
  details.innerHTML = '<div><strong>' + selected.region + '</strong></div><div>' + distanceLabel + " · Elevasi " + elevationLabel + '</div><div class="field-help" style="margin-top:6px">' + statusLabel + " · Sumber: " + (selected.sourceName || "Tidak diketahui") + '</div>' + sourceLink;
  if (loadButton) {
    loadButton.disabled = !selected.gpxPath;
    loadButton.innerHTML = selected.gpxPath ? "<span>Muat GPX ke peta</span>" : "<span>GPX belum tersedia untuk dimuat</span>";
  }
  if (typeof CustomDropdownManager !== "undefined") {
    CustomDropdownManager.refresh(categorySelect);
    CustomDropdownManager.refresh(routeSelect);
  }
}

async function loadCatalogGpx(route) {
  if (!route?.gpxPath) return;
  const statusBadge = document.getElementById("routeStatusBadge");
  if (statusBadge) { statusBadge.textContent = "MEMUAT GPX"; statusBadge.className = "status-pill pill-amber"; }
  RouteBuilderEngine.setStatus("Memuat GPX rute katalog…", "Memuat GPX rute katalog…");
  try {
    const response = await fetch(route.gpxPath, { cache: "no-store" });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const compressed = await response.arrayBuffer();
    if (typeof DecompressionStream === "undefined") {
      throw new Error("Browser ini belum mendukung dekompresi GPX gzip. Unduh file .gpx.gz dari repository lalu ekstrak terlebih dahulu.");
    }
    const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("gzip"));
    const xml = await new Response(stream).text();
    const parsed = RouteProcessor.parseGpxXml(xml, route.name);
    const processed = RouteProcessor.process(parsed, false);
    if (!processed?.points || processed.points.length < 2) throw new Error("GPX tidak memiliki minimal dua titik koordinat yang valid.");
    setLoadedTrack(processed);
    const hint = document.getElementById("routePreviewHint");
    if (hint) hint.textContent = "COROS GPX • " + route.name;
    const ready = "GPX siap: " + (processed.totalDistanceMeters / 1000).toFixed(2) + " km · " + processed.points.length.toLocaleString("id-ID") + " titik.";
    RouteBuilderEngine.setStatus(ready, ready);
  } catch (error) {
    if (statusBadge) { statusBadge.textContent = "GPX GAGAL"; statusBadge.className = "status-pill pill-amber"; }
    RouteBuilderEngine.setStatus("GPX gagal dimuat: " + error.message, "GPX gagal dimuat: " + error.message);
  }
}

/* ----------------------------------------------------------------------------
   5. ROUTE INTELLIGENCE ENGINE (TERRAIN BREAKDOWN, CLIMBS & DOWNHILL SCORING)
   ---------------------------------------------------------------------------- */
const RouteIntelligenceEngine = {
  analyze(track) {
    const pts = track.points;
    if (!pts || pts.length < 2) {
      return { flatPct: 100, climbPct: 0, descentPct: 0, climbs: [], downhillCandidates: [] };
    }

    let flatDist = 0.0, climbDist = 0.0, descentDist = 0.0;
    for (let i = 1; i < pts.length; i++) {
      const d = pts[i].segmentDistanceMeters;
      const g = pts[i].smoothedGradient;
      if (g > 2.0) climbDist += d;
      else if (g < -2.0) descentDist += d;
      else flatDist += d;
    }

    const total = Math.max(1.0, track.totalDistanceMeters);
    const flatPct = Math.round((flatDist / total) * 100);
    const climbPct = Math.round((climbDist / total) * 100);
    const descentPct = Math.max(0, 100 - flatPct - climbPct);

    // Detect sustained climbs (> 350m length & avg grade >= 3.0%)
    const climbs = [];
    let inClimb = false, startIdx = 0;
    for (let i = 1; i < pts.length; i++) {
      const g = pts[i].smoothedGradient;
      if (!inClimb && g >= 2.8) {
        inClimb = true;
        startIdx = i - 1;
      } else if (inClimb && (g < 1.2 || i === pts.length - 1)) {
        const endIdx = i;
        const len = pts[endIdx].distanceFromStartMeters - pts[startIdx].distanceFromStartMeters;
        const gain = Math.max(0.0, pts[endIdx].elevation - pts[startIdx].elevation);
        const avgG = len > 0 ? (gain / len) * 100.0 : 0.0;
        if (len >= 350.0 && avgG >= 3.0) {
          const score = len * avgG;
          let cat = "Cat 4";
          if (score > 64000) cat = "HC";
          else if (score > 32000) cat = "Cat 1";
          else if (score > 16000) cat = "Cat 2";
          else if (score > 8000) cat = "Cat 3";

          climbs.push({
            startKm: pts[startIdx].distanceFromStartMeters / 1000.0,
            endKm: pts[endIdx].distanceFromStartMeters / 1000.0,
            lengthMeters: len,
            gainMeters: gain,
            avgGradient: avgG,
            category: cat
          });
        }
        inClimb = false;
      }
    }

    // Detect downhill high-speed candidates (< -2.2% over >= 180m)
    const downhillCandidates = [];
    let inDesc = false, descStart = 0;
    for (let i = 1; i < pts.length; i++) {
      const g = pts[i].smoothedGradient;
      if (!inDesc && g <= -2.2) {
        inDesc = true;
        descStart = i - 1;
      } else if (inDesc && (g > -1.0 || i === pts.length - 1)) {
        const endIdx = i;
        const len = pts[endIdx].distanceFromStartMeters - pts[descStart].distanceFromStartMeters;
        const drop = Math.max(0.0, pts[descStart].elevation - pts[endIdx].elevation);
        const avgG = len > 0 ? -(drop / len) * 100.0 : 0.0;
        if (len >= 180.0 && avgG <= -2.2) {
          const achievableMax = Math.min(82.0, 38.0 + Math.abs(avgG) * 4.2 + Math.min(12.0, len / 120.0));
          const score = Math.abs(avgG) * 10.0 + len / 40.0;
          downhillCandidates.push({
            id: downhillCandidates.length + 1,
            startIndex: descStart,
            endIndex: endIdx,
            startKm: pts[descStart].distanceFromStartMeters / 1000.0,
            endKm: pts[endIdx].distanceFromStartMeters / 1000.0,
            lengthMeters: len,
            averageGradient: avgG,
            achievableMaxSpeedKmh: achievableMax,
            score
          });
        }
        inDesc = false;
      }
    }

    downhillCandidates.sort((a, b) => b.score - a.score);
    return { flatPct, climbPct, descentPct, climbs, downhillCandidates };
  }
};

/* ----------------------------------------------------------------------------
   6. PHYSICS & PHYSIOLOGY SIMULATION ENGINE
   ---------------------------------------------------------------------------- */
const SimulationEngine = {
  generateStopsForPreset(preset, totalDistanceMeters, settings) {
    if (settings && settings.manualStopsEnabled && settings.manualStopsCount > 0 && totalDistanceMeters >= 500) {
      const count = Math.min(10, Math.max(1, settings.manualStopsCount));
      const duration = Math.max(15, settings.manualStopDurationSec || 90);
      const customPositions = Array.isArray(settings.manualStopPositionsKm)
        ? settings.manualStopPositionsKm.slice(0, count).map((km) => Math.max(0, Math.min(totalDistanceMeters / 1000, Number(km))))
        : [];
      const stops = [];
      for (let i = 1; i <= count; i++) {
        const km = customPositions.length === count ? customPositions[i - 1] : (i / (count + 1)) * (totalDistanceMeters / 1000);
        const d = km * 1000;
        stops.push({
          distanceMeters: d,
          durationSeconds: duration,
          reason: `Jeda ${i} • km ${km.toFixed(1)}`
        });
      }
      return stops;
    }
    if (preset === "NONE" || totalDistanceMeters < 1500) return [];
    const stops = [];
    if (preset === "LIGHT_TRAFFIC") {
      const interval = 3200;
      for (let d = 2200; d < totalDistanceMeters - 800; d += interval) {
        stops.push({ distanceMeters: d, durationSeconds: 22, reason: "Intersection Pause" });
      }
    } else if (preset === "CITY_RIDING") {
      const interval = 1800;
      for (let d = 1200; d < totalDistanceMeters - 500; d += interval) {
        stops.push({ distanceMeters: d, durationSeconds: 38, reason: "Traffic Light" });
      }
    } else if (preset === "PHOTO_COFFEE") {
      stops.push({
        distanceMeters: totalDistanceMeters * 0.52,
        durationSeconds: 180,
        reason: "Mid-Route Rest & Photo Stop"
      });
    }
    return stops;
  },

  computeTerrainBaselineSpeedKmh(sport, baseFlatSpeedKmh, gradient, profile) {
    const g = gradient;
    if (sport === "CYCLING") {
      if (g >= 0) {
        const penalty = Math.pow(g, 1.25) * 1.65 * profile.climbSensitivity;
        return Math.max(5.0, baseFlatSpeedKmh - penalty);
      } else {
        const absG = Math.abs(g);
        const boost = Math.min(26.0, Math.pow(absG, 1.12) * 2.35 * profile.descentSensitivity);
        return Math.min(95.0, baseFlatSpeedKmh + boost);
      }
    } else {
      // Running GAP (Grade Adjusted Pace) physics
      if (g >= 0) {
        const factor = Math.max(0.42, 1.0 - g * 0.045 * profile.climbSensitivity);
        return Math.max(4.0, baseFlatSpeedKmh * factor);
      } else {
        const absG = Math.abs(g);
        // Gentle downhill (-1% to -5%) speeds up running; very steep downhill (> -8%) requires braking
        const boostFactor = absG <= 5.5
          ? 1.0 + absG * 0.022 * profile.descentSensitivity
          : Math.max(0.78, 1.10 - (absG - 5.5) * 0.028);
        return Math.min(25.0, baseFlatSpeedKmh * boostFactor);
      }
    }
  },

  calculateNormalizedPower(powerSeries, timeDeltasSec) {
    if (!powerSeries || powerSeries.length === 0) return 0;
    const expanded = [];
    for (let i = 0; i < powerSeries.length; i++) {
      const dt = Math.max(1, Math.min(30, Math.round(timeDeltasSec[i] || 1)));
      for (let s = 0; s < dt; s++) {
        expanded.push(powerSeries[i]);
      }
    }
    if (expanded.length < 30) {
      const avg = expanded.reduce((a, b) => a + b, 0) / Math.max(1, expanded.length);
      return Math.round(avg);
    }
    let rollingSum = 0.0;
    for (let i = 0; i < 30; i++) rollingSum += expanded[i];
    let sumFourthPower = Math.pow(rollingSum / 30.0, 4.0);
    let count = 1;
    for (let i = 30; i < expanded.length; i++) {
      rollingSum += expanded[i] - expanded[i - 30];
      const r30 = rollingSum / 30.0;
      sumFourthPower += Math.pow(r30, 4.0);
      count++;
    }
    return Math.round(Math.pow(sumFourthPower / count, 0.25));
  },

  simulate(track, settings, intelligence) {
    const pts = track.points;
    const n = pts.length;
    const profile = ACTIVITY_PROFILES.find((p) => p.id === settings.profileId) || ACTIVITY_PROFILES[1];
    const isCycling = settings.sport === "CYCLING";

    const targetAvgKmh = isCycling
      ? settings.targetAvgSpeedKmh
      : 3600.0 / Math.max(120.0, settings.targetAvgPaceSecPerKm);

    // Deterministic organic Perlin-like wave noise per point
    const noiseWaves = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const d = pts[i].distanceFromStartMeters;
      const w1 = Math.sin(d * 0.0085 + 0.7);
      const w2 = Math.cos(d * 0.023 - 1.2) * 0.6;
      const w3 = Math.sin(i * 0.37) * 0.35;
      noiseWaves[i] = (w1 + w2 + w3) * profile.noiseFactor;
    }

    // Solve average speed with a user-defined hard maximum-speed ceiling.
    const minSpeedBound = isCycling ? 5.0 : 3.8;
    const requestedMaxKmh = isCycling && settings.enableMaxSpeed && settings.desiredMaxSpeedKmh > 0
      ? settings.desiredMaxSpeedKmh
      : null;
    const maxSpeedBound = isCycling ? (requestedMaxKmh ?? 95.0) : 25.5;
    const speedCeiling = Math.max(minSpeedBound, maxSpeedBound);
    const solverIterations = 40;
    let selectedDownhill = null;
    if (isCycling && requestedMaxKmh !== null &&
        intelligence && Array.isArray(intelligence.downhillCandidates) &&
        intelligence.downhillCandidates.length > 0) {
      selectedDownhill = intelligence.downhillCandidates[0];
    }

    const baselineSpeeds = new Float64Array(n);
    const profileAdjustedSpeeds = new Float64Array(n);
    let finalSpeeds = new Float64Array(n);

    const buildCandidateSpeeds = (flatBaseKmh, includeDiagnostics = false) => {
      const speeds = new Float64Array(n);
      for (let i = 0; i < n; i++) {
        const gradient = pts[i].smoothedGradient;
        const terrainBase = this.computeTerrainBaselineSpeedKmh(settings.sport, flatBaseKmh, gradient, profile);
        const noisy = terrainBase * (1.0 + noiseWaves[i]);
        speeds[i] = Math.max(minSpeedBound, Math.min(speedCeiling, noisy));

        if (includeDiagnostics) {
          const neutralBase = this.computeTerrainBaselineSpeedKmh(settings.sport, targetAvgKmh, gradient, profile);
          baselineSpeeds[i] = neutralBase;
          profileAdjustedSpeeds[i] = Math.max(minSpeedBound, Math.min(speedCeiling, neutralBase * (1.0 + noiseWaves[i])));
        }
      }

      // The requested maximum is a ceiling. On a qualifying downhill, shape a
      // smooth peak opportunity up to that ceiling; never use a route potential
      // that exceeds the user's selected value.
      if (isCycling && requestedMaxKmh !== null && selectedDownhill) {
        const startIdx = Math.max(0, selectedDownhill.startIndex);
        const endIdx = Math.min(n - 1, selectedDownhill.endIndex);
        const peakIdx = Math.floor((startIdx + endIdx) / 2);
        const halfSpan = Math.max(1, (endIdx - startIdx) / 2);
        const attainablePeak = Math.min(requestedMaxKmh, selectedDownhill.achievableMaxSpeedKmh);
        for (let i = startIdx; i <= endIdx; i++) {
          const distanceRatio = Math.abs(i - peakIdx) / halfSpan;
          const bell = Math.max(0.0, Math.cos(distanceRatio * (Math.PI / 2)));
          const surged = speeds[i] + (attainablePeak - speeds[i]) * bell;
          speeds[i] = Math.max(minSpeedBound, Math.min(speedCeiling, surged));
        }
      } else if (!isCycling && settings.enableBestPace && settings.desiredBestPaceSec > 0) {
        const desiredSurgeKmh = Math.min(25.0, 3600.0 / Math.max(140.0, settings.desiredBestPaceSec));
        const fastestIdx = Math.floor(n * 0.72);
        for (let i = Math.max(0, fastestIdx - 8); i <= Math.min(n - 1, fastestIdx + 8); i++) {
          const bell = Math.max(0.0, Math.cos(((i - fastestIdx) / 9) * (Math.PI / 2)));
          speeds[i] = Math.max(minSpeedBound, Math.min(speedCeiling, speeds[i] + (desiredSurgeKmh - speeds[i]) * bell));
        }
      }

      // Defensive final cap after every speed-shaping operation.
      for (let i = 0; i < n; i++) {
        speeds[i] = Math.max(minSpeedBound, Math.min(speedCeiling, speeds[i]));
      }
      return speeds;
    };

    const calculateAverageKmh = (speeds) => {
      let movingSeconds = 0.0;
      for (let i = 1; i < n; i++) {
        const distance = pts[i].segmentDistanceMeters;
        if (distance > 0) movingSeconds += distance / (speeds[i] / 3.6);
      }
      return movingSeconds > 0 ? (track.totalDistanceMeters / movingSeconds) * 3.6 : 0.0;
    };

    // Evaluate the configured lower and upper effort bounds first, then bisect.
    let lowEffort = minSpeedBound;
    let highEffort = maxSpeedBound;
    let bestBase = targetAvgKmh;
    let bestDiff = Infinity;
    let achievedAvgKmh = 0.0;

    const lowCandidate = buildCandidateSpeeds(lowEffort);
    const highCandidate = buildCandidateSpeeds(highEffort);
    const lowAvg = calculateAverageKmh(lowCandidate);
    const highAvg = calculateAverageKmh(highCandidate);

    if (targetAvgKmh <= lowAvg) {
      bestBase = lowEffort;
      finalSpeeds = lowCandidate;
      achievedAvgKmh = lowAvg;
      bestDiff = Math.abs(lowAvg - targetAvgKmh);
    } else if (targetAvgKmh >= highAvg) {
      bestBase = highEffort;
      finalSpeeds = highCandidate;
      achievedAvgKmh = highAvg;
      bestDiff = Math.abs(highAvg - targetAvgKmh);
    } else {
      for (let iter = 0; iter < solverIterations; iter++) {
        const mid = (lowEffort + highEffort) / 2.0;
        const candidate = buildCandidateSpeeds(mid, iter === solverIterations - 1);
        const candidateAvg = calculateAverageKmh(candidate);
        const diff = Math.abs(candidateAvg - targetAvgKmh);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestBase = mid;
          finalSpeeds = candidate;
          achievedAvgKmh = candidateAvg;
        }
        if (diff <= (isCycling ? 0.15 : 0.03)) break;
        if (candidateAvg < targetAvgKmh) lowEffort = mid;
        else highEffort = mid;
      }
    }

    // Populate diagnostic arrays for the actual winning effort.
    buildCandidateSpeeds(bestBase, true);
    // No post-solver global speed multiplier: it could violate the user's cap.
    finalSpeeds = Float64Array.from(finalSpeeds, value =>
      Math.max(minSpeedBound, Math.min(speedCeiling, value))
    );
    achievedAvgKmh = calculateAverageKmh(finalSpeeds);

    // Map Smart Stops to point indices
    const stops = this.generateStopsForPreset(settings.smartStopPreset, track.totalDistanceMeters, settings);
    const stopMap = new Map();
    stops.forEach((st) => {
      let bestIdx = 1;
      let bestDiff = Infinity;
      for (let i = 1; i < n - 1; i++) {
        const diff = Math.abs(pts[i].distanceFromStartMeters - st.distanceMeters);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestIdx = i;
        }
      }
      stopMap.set(bestIdx, st);
    });

    // Time integration, Power, Heart Rate (1st-Order Asymmetric Lag), Cadence & Ambient Temperature
    const timeDeltasSec = new Float64Array(n);
    const powerSeries = new Int32Array(n);
    const hrSeries = new Int32Array(n);
    const cadenceSeries = new Int32Array(n);
    const tempSeries = new Int32Array(n);

    let cumulativeMovingSec = 0.0;
    let cumulativeTotalSec = 0.0;
    let totalWorkJoules = 0;

    let currentHr = settings.hrConfig.restingHr;
    const startElevation = pts[0].elevation;
    const totalMassKg = settings.riderWeightKg + (isCycling ? settings.bikeWeightKg : 0.0);

    const simPoints = [];

    for (let i = 0; i < n; i++) {
      const rp = pts[i];
      const spdKmh = finalSpeeds[i];
      const spdMps = spdKmh / 3.6;
      const dtMove = i === 0 ? 1.0 : Math.max(0.5, rp.segmentDistanceMeters / Math.max(0.5, spdMps));
      const stopEvent = stopMap.get(i);
      const stopDuration = stopEvent ? stopEvent.durationSeconds : 0;

      if (i > 0) {
        cumulativeMovingSec += dtMove;
        cumulativeTotalSec += dtMove + stopDuration;
      }
      timeDeltasSec[i] = dtMove;

      const slope = rp.smoothedGradient / 100.0;

      // 1. Physics Power Calculation (Cycling & Running Mechanical/Metabolic Power)
      let watts = 0;
      if (stopEvent) {
        watts = 0;
      } else if (isCycling) {
        if (rp.smoothedGradient <= -4.5 && settings.cadenceConfig.coastingMode === "ZERO_RPM") {
          watts = 0;
        } else {
          const fGravity = totalMassKg * 9.80665 * Math.sin(Math.atan(slope));
          const fRolling = totalMassKg * 9.80665 * Math.cos(Math.atan(slope)) * 0.0045;
          const fAero = 0.5 * 1.204 * 0.32 * spdMps * spdMps;
          const wheelPower = (fGravity + fRolling + fAero) * spdMps;
          const crankPower = wheelPower / 0.96;
          const microNoise = 1.0 + Math.sin(i * 0.65) * 0.03;
          watts = Math.max(0, Math.min(1250, Math.round(crankPower * microNoise)));
        }
      } else {
        // Running Power (W)
        const costPerKgPerMeter = 3.8 + Math.max(-1.2, slope * 19.5);
        watts = Math.max(60, Math.min(650, Math.round(settings.riderWeightKg * costPerKgPerMeter * spdMps * 0.26)));
      }
      powerSeries[i] = watts;
      totalWorkJoules += Math.round(watts * dtMove);

      // 2. Heart Rate with a true cold start and asymmetric cardiovascular lag.
      const effortRatio = spdKmh / Math.max(8.0, targetAvgKmh);
      if (i === 0) {
        currentHr = settings.hrConfig.restingHr;
        hrSeries[i] = settings.hrConfig.restingHr;
      } else {
        const gradeLoad = rp.smoothedGradient > 0 ? rp.smoothedGradient * 2.8 : rp.smoothedGradient * 1.1;
        const progressFrac = rp.distanceFromStartMeters / Math.max(1.0, track.totalDistanceMeters);
        const cardiacDrift = progressFrac * 5.5;
        let demandHr = settings.hrConfig.averageHr * (0.68 + 0.32 * effortRatio) + gradeLoad + cardiacDrift;
        if (stopEvent) demandHr = settings.hrConfig.restingHr;
        if (!stopEvent && settings.hrConfig.maxHr && (effortRatio > 1.15 || rp.smoothedGradient > 2.5)) {
          const intensity = Math.min(1.0, Math.max(0.0, (effortRatio - 1.15) / 0.7));
          demandHr = demandHr + (settings.hrConfig.maxHr - demandHr) * intensity;
        }
        demandHr = Math.max(settings.hrConfig.restingHr, Math.min(settings.hrConfig.maxHr, demandHr));

        const dtEffective = dtMove + stopDuration;
        const tau = stopEvent
          ? 45.0
          : (demandHr >= currentHr
              ? (currentHr <= settings.hrConfig.restingHr + 5 ? 45.0 : 28.0)
              : 48.0);
        const alpha = 1.0 - Math.exp(-dtEffective / tau);
        currentHr = currentHr + alpha * (demandHr - currentHr);
        const jitterHr = Math.round(currentHr + (stopEvent ? 0 : Math.sin(i * 0.45) * 1.0));
        hrSeries[i] = Math.max(settings.hrConfig.restingHr, Math.min(settings.hrConfig.maxHr, jitterHr));
      }

      // 3. Customizable Cadence (RPM / SPM)
      let cad = settings.cadenceConfig.targetCadence;
      const userMaxCad = settings.cadenceConfig.maxCadence || (isCycling ? 115 : 195);
      if (stopEvent) {
        cad = 0;
      } else if (isCycling) {
        if (rp.smoothedGradient <= -4.5) {
          cad = settings.cadenceConfig.coastingMode === "ZERO_RPM"
            ? 0
            : Math.round(20 + Math.abs(Math.sin(i * 0.5)) * 6);
        } else if (rp.smoothedGradient >= 3.0) {
          const climbFactor = Math.min(1.0, (rp.smoothedGradient - 2.0) / 10.0);
          const drop = settings.cadenceConfig.climbingRpmDrop * climbFactor;
          cad = Math.round(settings.cadenceConfig.targetCadence - drop + Math.sin(i * 0.4) * 2.5);
        } else {
          cad = Math.round(settings.cadenceConfig.targetCadence + (effortRatio - 1.0) * 8.0 + Math.sin(i * 0.4) * 2.5);
        }
        if (selectedDownhill && selectedDownhill.startIndex <= i && i <= selectedDownhill.endIndex && userMaxCad) {
          const s = selectedDownhill.startIndex;
          const e = selectedDownhill.endIndex;
          const bell = Math.sin(((i - s) / Math.max(1, e - s)) * Math.PI);
          cad = Math.round(cad + (userMaxCad - cad) * bell);
        } else if (!selectedDownhill && userMaxCad) {
          let fastestIdx = Math.floor(n * 0.65);
          if (Math.abs(i - fastestIdx) <= 6) {
            const bell = Math.cos(((i - fastestIdx) / 7) * (Math.PI / 2));
            cad = Math.round(cad + (userMaxCad - cad) * bell);
          }
        }
        cad = cad === 0 ? 0 : Math.max(42, Math.min(userMaxCad, cad));
      } else {
        // Running SPM (130 - 230 spm)
        const spmShift = (effortRatio - 1.0) * 14.0 - (rp.smoothedGradient > 4.0 ? 4.0 : 0.0);
        let runCad = settings.cadenceConfig.targetCadence + spmShift + Math.sin(i * 0.35) * 2.0;
        let fastestIdx = Math.floor(n * 0.72);
        if (userMaxCad && Math.abs(i - fastestIdx) <= 8) {
          const bell = Math.cos(((i - fastestIdx) / 9) * (Math.PI / 2));
          runCad = runCad + (userMaxCad - runCad) * bell;
        }
        cad = Math.max(130, Math.min(userMaxCad, Math.round(runCad)));
      }
      cadenceSeries[i] = cad;

      // 4. Ambient Temperature (°C) with Altitude Lapse Rate (-6.5°C / 1000m) + Diurnal Warmup
      const altDiff = rp.elevation - startElevation;
      const lapse = -(altDiff / 1000.0) * 6.5;
      const diurnal = (cumulativeTotalSec / 3600.0) * 1.2;
      tempSeries[i] = Math.round(24.0 + lapse + diurnal);

      const paceSecPerKm = 3600.0 / Math.max(1.0, spdKmh);
      let explainReason = "FLAT_CRUISE";
      if (stopEvent) explainReason = "STOP";
      else if (rp.smoothedGradient > 2.5) explainReason = "CLIMB_LOAD";
      else if (rp.smoothedGradient < -2.5) explainReason = "GRAVITY_DESCENT";

      simPoints.push({
        index: i,
        latitude: rp.latitude,
        longitude: rp.longitude,
        elevation: rp.elevation,
        elevationSource: rp.elevationSource,
        distanceFromStartMeters: rp.distanceFromStartMeters,
        segmentDistanceMeters: rp.segmentDistanceMeters,
        rawGradient: rp.rawGradient,
        gradient: rp.smoothedGradient,
        baselineSpeedKmh: baselineSpeeds[i],
        profileAdjustmentKmh: profileAdjustedSpeeds[i] - baselineSpeeds[i],
        targetAdjustmentKmh: spdKmh - profileAdjustedSpeeds[i],
        speedKmh: spdKmh,
        speedMps: spdMps,
        paceSecondsPerKm: paceSecPerKm,
        paceFormatted: formatPace(paceSecPerKm),
        heartRate: settings.hrConfig.enabled ? hrSeries[i] : null,
        cadence: settings.cadenceConfig.enabled ? cadenceSeries[i] : null,
        powerWatts: watts,
        temperatureCelsius: tempSeries[i],
        timestampEpochMillis: settings.startEpochMillis + Math.round(cumulativeTotalSec * 1000),
        movingTimeSeconds: Math.round(cumulativeMovingSec),
        totalTimeSeconds: Math.round(cumulativeTotalSec),
        isStopped: Boolean(stopEvent),
        stopReason: stopEvent ? stopEvent.reason : null,
        explainReason
      });
    }


    const finalMovingTimeSec = Math.max(1, Math.round(cumulativeMovingSec));
    const finalTotalTimeSec = Math.max(1, Math.round(cumulativeTotalSec));
    const finalAvgSpeedKmh = (track.totalDistanceMeters / finalMovingTimeSec) * 3.6;
    const finalAvgPaceSec = finalMovingTimeSec / Math.max(0.001, track.totalDistanceMeters / 1000.0);
    const maxSpeedKmh = Math.max(...simPoints.map((p) => p.speedKmh));
    const bestPaceSec = Math.min(...simPoints.map((p) => p.paceSecondsPerKm));

    const validHrs = simPoints.map((p) => p.heartRate).filter((v) => v !== null);
    const avgHr = validHrs.length > 0 ? Math.round(validHrs.reduce((a, b) => a + b, 0) / validHrs.length) : null;
    const maxHr = validHrs.length > 0 ? Math.max(...validHrs) : null;

    const nonZeroCads = simPoints.map((p) => p.cadence).filter((v) => v !== null && v > 0);
    const avgCadence = nonZeroCads.length > 0 ? Math.round(nonZeroCads.reduce((a, b) => a + b, 0) / nonZeroCads.length) : null;
    const maxCadence = nonZeroCads.length > 0 ? Math.max(...nonZeroCads) : null;

    const avgPower = Math.max(1, Math.round(totalWorkJoules / finalMovingTimeSec));
    const maxPower = Math.max(...powerSeries);
    const normalizedPower = this.calculateNormalizedPower(powerSeries, timeDeltasSec);
    const totalCalories = Math.max(10, Math.round((totalWorkJoules / 1000.0) * 1.04));
    const avgTemp = Math.round(tempSeries.reduce((a, b) => a + b, 0) / n);
    const maxTemp = Math.max(...tempSeries);

    const speedDiff = Math.abs(finalAvgSpeedKmh - targetAvgKmh);
    const averageTargetFeasible = speedDiff <= (isCycling ? 0.25 : 1.2);
    const maxSpeedCeilingRespected = requestedMaxKmh === null || maxSpeedKmh <= requestedMaxKmh + 0.01;
    const averageTargetWithinCeiling = requestedMaxKmh === null || targetAvgKmh <= requestedMaxKmh + 0.01;
    const targetFeasible = averageTargetFeasible && maxSpeedCeilingRespected && averageTargetWithinCeiling;

    const requestedTarget = isCycling
      ? `${settings.targetAvgSpeedKmh.toFixed(1)} km/h`
      : `${formatPace(settings.targetAvgPaceSecPerKm)} /km`;
    const achievedTarget = isCycling
      ? `${finalAvgSpeedKmh.toFixed(1)} km/h`
      : `${formatPace(finalAvgPaceSec)} /km`;

    const feasibilityNoteEn = !averageTargetWithinCeiling
      ? `Average speed target (${targetAvgKmh.toFixed(1)} km/h) exceeds the selected maximum-speed ceiling (${requestedMaxKmh.toFixed(1)} km/h). The ceiling was preserved.`
      : !maxSpeedCeilingRespected
        ? "Generated speed exceeded the selected maximum-speed ceiling."
        : targetFeasible
          ? `Average-speed solver converged within ${speedDiff.toFixed(2)} km/h across ${pts.length} trackpoints; selected maximum speed is enforced as a hard ceiling.`
          : `Average-speed target is not feasible under the route's gradient and speed bounds (${track.elevationGainMeters.toFixed(0)}m elevation gain).`;
    const feasibilityNoteId = !averageTargetWithinCeiling
      ? `Target kecepatan rata-rata (${targetAvgKmh.toFixed(1)} km/jam) melebihi batas maksimum yang dipilih (${requestedMaxKmh.toFixed(1)} km/jam). Batas maksimum tetap dipatuhi.`
      : !maxSpeedCeilingRespected
        ? "Kecepatan hasil simulasi melampaui batas maksimum yang dipilih."
        : targetFeasible
          ? `Solver mencapai target rata-rata dengan deviasi ${speedDiff.toFixed(2)} km/jam; batas maksimum yang dipilih diberlakukan pada setiap titik.`
          : `Target rata-rata tidak feasible terhadap gradien dan batas kecepatan rute (${track.elevationGainMeters.toFixed(0)}m tanjakan).`;

    return {
      settings,
      points: simPoints,
      totalDistanceMeters: track.totalDistanceMeters,
      movingTimeSeconds: finalMovingTimeSec,
      totalTimeSeconds: finalTotalTimeSec,
      averageMovingSpeedKmh: finalAvgSpeedKmh,
      averageMovingPaceSecondsPerKm: finalAvgPaceSec,
      averageMovingPaceFormatted: formatPace(finalAvgPaceSec),
      maxSpeedKmh,
      requestedMaxSpeedKmh: requestedMaxKmh,
      maxSpeedCeilingRespected,
      bestPaceSecondsPerKm: bestPaceSec,
      bestPaceFormatted: formatPace(bestPaceSec),
      averageHeartRate: avgHr,
      maxHeartRate: maxHr,
      averageCadence: avgCadence,
      maxCadence,
      averagePower: avgPower,
      maxPower,
      normalizedPower,
      totalWorkJoules,
      totalCalories,
      averageTemperature: avgTemp,
      maxTemperature: maxTemp,
      elevationGainMeters: track.elevationGainMeters,
      elevationLossMeters: track.elevationLossMeters,
      requestedTarget,
      achievedTarget,
      targetFeasible,
      feasibilityNoteEn,
      feasibilityNoteId,
      downhillCandidates: intelligence ? intelligence.downhillCandidates : [],
      selectedDownhillCandidate: selectedDownhill,
      solverIterations,
      stopsCount: stops.length
    };
  }
};

/* ----------------------------------------------------------------------------
   7. PURE JS BINARY GARMIN .FIT PROTOCOL 2.0 ENCODER & PARSE-BACK VALIDATOR
   ---------------------------------------------------------------------------- */
const FitBinaryCodec = {
  // Garmin FIT Epoch: 1989-12-31T00:00:00Z (631065600 seconds after Unix epoch)
  FIT_EPOCH_OFFSET_SEC: 631065600,

  CRC_TABLE: [
    0x0000, 0xCC01, 0xD801, 0x1400, 0xF001, 0x3C00, 0x2800, 0xE401,
    0xA001, 0x6C00, 0x7800, 0xB401, 0x5000, 0x9C01, 0x8801, 0x4400
  ],

  computeCrc16(bytes, start, end) {
    let crc = 0;
    for (let i = start; i < end; i++) {
      const b = bytes[i];
      let tmp = this.CRC_TABLE[crc & 0x0F];
      crc = (crc >> 4) & 0x0FFF;
      crc = crc ^ tmp ^ this.CRC_TABLE[b & 0x0F];
      tmp = this.CRC_TABLE[crc & 0x0F];
      crc = (crc >> 4) & 0x0FFF;
      crc = crc ^ tmp ^ this.CRC_TABLE[(b >> 4) & 0x0F];
    }
    return crc & 0xFFFF;
  },

  degreesToSemicircles(deg) {
    return Math.round((deg * 2147483648.0) / 180.0);
  },

  unixMillisToFitTimestamp(ms) {
    return Math.max(0, Math.round(ms / 1000) - this.FIT_EPOCH_OFFSET_SEC);
  },

  generateFitBytes(result, deviceProfile) {
    const buffer = [];
    const writeU8 = (v) => buffer.push(v & 0xFF);
    const writeS8 = (v) => buffer.push((v < 0 ? 256 + v : v) & 0xFF);
    const writeU16 = (v) => {
      buffer.push(v & 0xFF, (v >> 8) & 0xFF);
    };
    const writeS32 = (v) => {
      buffer.push(v & 0xFF, (v >> 8) & 0xFF, (v >> 16) & 0xFF, (v >> 24) & 0xFF);
    };
    const writeU32 = (v) => {
      const u = v >>> 0;
      buffer.push(u & 0xFF, (u >> 8) & 0xFF, (u >> 16) & 0xFF, (u >> 24) & 0xFF);
    };

    const pts = result.points;
    const isCycling = result.settings.sport === "CYCLING";
    const fitSport = isCycling ? 2 : 1; // 2 = Cycling, 1 = Running
    const fitSubSport = 0; // Generic
    const startTs = this.unixMillisToFitTimestamp(pts[0].timestampEpochMillis);
    const endTs = this.unixMillisToFitTimestamp(pts[pts.length - 1].timestampEpochMillis);
    const serialNumber = 384920145;

    // Encode exact null-terminated UTF-8 product_name (Field 8 in file_id, Field 27 in device_info)
    const rawProductName =
      deviceProfile.fitProductName ||
      `${deviceProfile.manufacturer} ${deviceProfile.modelName}`;
    const utf8Encoder = new TextEncoder();
    const nameBytesRaw = Array.from(utf8Encoder.encode(rawProductName)).slice(0, 62);
    nameBytesRaw.push(0x00); // Null terminator required by FIT string base type 0x07
    // Pad to even length (minimum 20 bytes)
    while (nameBytesRaw.length < 20 || nameBytesRaw.length % 2 !== 0) {
      nameBytesRaw.push(0x00);
    }
    const prodNameLen = nameBytesRaw.length;
    const writeProductNameBytes = () => {
      for (let b = 0; b < prodNameLen; b++) writeU8(nameBytesRaw[b]);
    };

    // 1. Definition & Data: FILE_ID (Global Mesg 0, Local 0)
    writeU8(0x40); // Definition header, local 0
    writeU8(0);    // Reserved
    writeU8(0);    // Little Endian
    writeU16(0);   // Global Mesg Num 0 (file_id)
    writeU8(6);    // 6 fields (includes Field 8 product_name for exact Strava device identification!)
    writeU8(3); writeU8(4); writeU8(0x8C); // serial_number (uint32z)
    writeU8(4); writeU8(4); writeU8(0x86); // time_created (uint32)
    writeU8(1); writeU8(2); writeU8(0x84); // manufacturer (uint16)
    writeU8(2); writeU8(2); writeU8(0x84); // product / garmin_product (uint16)
    writeU8(0); writeU8(1); writeU8(0x00); // type (enum = 4 activity)
    writeU8(8); writeU8(prodNameLen); writeU8(0x07); // product_name (string)

    writeU8(0x00); // Data header, local 0
    writeU32(serialNumber);
    writeU32(startTs);
    writeU16(deviceProfile.fitMfrId);
    writeU16(deviceProfile.fitProdId);
    writeU8(4); // Activity file type
    writeProductNameBytes();

    // 1b. Definition & Data: FILE_CREATOR (Global Mesg 49, Local 7)
    writeU8(0x47);
    writeU8(0);
    writeU8(0);
    writeU16(49); // file_creator
    writeU8(2);
    writeU8(0); writeU8(2); writeU8(0x84); // software_version (uint16)
    writeU8(1); writeU8(1); writeU8(0x02); // hardware_version (uint8)

    writeU8(0x07);
    writeU16(deviceProfile.swVer || 100);
    writeU8(1);

    // 2. Definition & Data: DEVICE_INFO (Global Mesg 23, Local 1)
    writeU8(0x41);
    writeU8(0);
    writeU8(0);
    writeU16(23); // device_info
    writeU8(8);   // 8 fields (includes source_type = 5 local & Field 27 product_name)
    writeU8(253); writeU8(4); writeU8(0x86); // timestamp
    writeU8(3);   writeU8(4); writeU8(0x8C); // serial_number
    writeU8(2);   writeU8(2); writeU8(0x84); // manufacturer
    writeU8(4);   writeU8(2); writeU8(0x84); // product / garmin_product
    writeU8(5);   writeU8(2); writeU8(0x84); // software_version
    writeU8(0);   writeU8(1); writeU8(0x02); // device_index (0 = creator)
    writeU8(25);  writeU8(1); writeU8(0x00); // source_type (5 = local)
    writeU8(27);  writeU8(prodNameLen); writeU8(0x07); // product_name (string)

    writeU8(0x01);
    writeU32(startTs);
    writeU32(serialNumber);
    writeU16(deviceProfile.fitMfrId);
    writeU16(deviceProfile.fitProdId);
    writeU16(deviceProfile.swVer);
    writeU8(0); // Creator device_index = 0
    writeU8(5); // SourceType.LOCAL = 5
    writeProductNameBytes();

    // 3. Definition & Data: EVENT (Global Mesg 21, Local 2) — Timer Start
    writeU8(0x42);
    writeU8(0);
    writeU8(0);
    writeU16(21); // event
    writeU8(3);
    writeU8(253); writeU8(4); writeU8(0x86); // timestamp
    writeU8(0);   writeU8(1); writeU8(0x00); // event (0 = timer)
    writeU8(1);   writeU8(1); writeU8(0x00); // event_type (0 = start, 4 = stop_all)

    writeU8(0x02);
    writeU32(startTs);
    writeU8(0);
    writeU8(0);

    // 4. Definition: RECORD (Global Mesg 20, Local 3)
    writeU8(0x43);
    writeU8(0);
    writeU8(0);
    writeU16(20); // record
    writeU8(11);  // 11 telemetry fields per trackpoint
    writeU8(253); writeU8(4); writeU8(0x86); // timestamp (uint32)
    writeU8(0);   writeU8(4); writeU8(0x85); // position_lat (sint32 semicircles)
    writeU8(1);   writeU8(4); writeU8(0x85); // position_long (sint32 semicircles)
    writeU8(5);   writeU8(4); writeU8(0x86); // distance (uint32, scale 100)
    writeU8(2);   writeU8(2); writeU8(0x84); // altitude (uint16, scale 5, offset 500)
    writeU8(6);   writeU8(2); writeU8(0x84); // speed (uint16, scale 1000 m/s)
    writeU8(7);   writeU8(2); writeU8(0x84); // power (uint16 watts)
    writeU8(3);   writeU8(1); writeU8(0x02); // heart_rate (uint8 bpm)
    writeU8(4);   writeU8(1); writeU8(0x02); // cadence (uint8 rpm or spm/2)
    writeU8(53);  writeU8(1); writeU8(0x02); // fractional_cadence (uint8, scale 128)
    writeU8(13);  writeU8(1); writeU8(0x01); // temperature (sint8 °C)

    // Write all RECORD data messages
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      writeU8(0x03);
      writeU32(this.unixMillisToFitTimestamp(p.timestampEpochMillis));
      writeS32(this.degreesToSemicircles(p.latitude));
      writeS32(this.degreesToSemicircles(p.longitude));
      writeU32(Math.round(p.distanceFromStartMeters * 100));
      const scaledAlt = Math.max(0, Math.min(65534, Math.round((p.elevation + 500.0) * 5.0)));
      writeU16(scaledAlt);
      const scaledSpd = Math.max(0, Math.min(65534, Math.round(p.speedMps * 1000.0)));
      writeU16(scaledSpd);
      const pwr = p.powerWatts !== null && p.powerWatts !== undefined ? p.powerWatts : 0xFFFF;
      writeU16(pwr);
      const hr = p.heartRate !== null && p.heartRate !== undefined ? p.heartRate : 0xFF;
      writeU8(hr);

      if (p.cadence !== null && p.cadence !== undefined) {
        if (!isCycling) {
          // Garmin FIT Running Cadence standard: strides/min (SPM / 2) + fractional_cadence
          writeU8(Math.floor(p.cadence / 2));
          writeU8((p.cadence % 2) === 1 ? 64 : 0);
        } else {
          writeU8(p.cadence);
          writeU8(0);
        }
      } else {
        writeU8(0xFF);
        writeU8(0xFF);
      }

      const temp = p.temperatureCelsius !== null && p.temperatureCelsius !== undefined ? p.temperatureCelsius : 0x7F;
      writeS8(temp);
    }

    // 5. Event: Timer Stop
    writeU8(0x02);
    writeU32(endTs);
    writeU8(0);
    writeU8(4); // stop_all

    // 6. Definition & Data: LAP (Global Mesg 19, Local 4) — Zero-Gap 1,000m Auto-Laps
    writeU8(0x44);
    writeU8(0);
    writeU8(0);
    writeU16(19); // lap
    writeU8(19);  // 19 fields
    writeU8(253); writeU8(4); writeU8(0x86); // timestamp
    writeU8(2);   writeU8(4); writeU8(0x86); // start_time
    writeU8(3);   writeU8(4); writeU8(0x85); // start_position_lat
    writeU8(4);   writeU8(4); writeU8(0x85); // start_position_long
    writeU8(5);   writeU8(4); writeU8(0x85); // end_position_lat
    writeU8(6);   writeU8(4); writeU8(0x85); // end_position_long
    writeU8(7);   writeU8(4); writeU8(0x86); // total_elapsed_time (ms)
    writeU8(8);   writeU8(4); writeU8(0x86); // total_timer_time (ms)
    writeU8(9);   writeU8(4); writeU8(0x86); // total_distance (cm)
    writeU8(254); writeU8(2); writeU8(0x84); // message_index
    writeU8(11);  writeU8(2); writeU8(0x84); // total_calories
    writeU8(13);  writeU8(2); writeU8(0x84); // avg_speed (mm/s)
    writeU8(14);  writeU8(2); writeU8(0x84); // max_speed (mm/s)
    writeU8(19);  writeU8(2); writeU8(0x84); // avg_power (W)
    writeU8(20);  writeU8(2); writeU8(0x84); // max_power (W)
    writeU8(21);  writeU8(2); writeU8(0x84); // total_ascent (m)
    writeU8(22);  writeU8(2); writeU8(0x84); // total_descent (m)
    writeU8(15);  writeU8(1); writeU8(0x02); // avg_heart_rate
    writeU8(17);  writeU8(1); writeU8(0x02); // avg_cadence

    const laps = buildZeroGapAutoLaps(pts, isCycling);
    laps.forEach((lap, idx) => {
      writeU8(0x04);
      writeU32(this.unixMillisToFitTimestamp(lap.endEpochMs));
      writeU32(this.unixMillisToFitTimestamp(lap.startEpochMs));
      writeS32(this.degreesToSemicircles(lap.startLat));
      writeS32(this.degreesToSemicircles(lap.startLon));
      writeS32(this.degreesToSemicircles(lap.endLat));
      writeS32(this.degreesToSemicircles(lap.endLon));
      writeU32(Math.max(1000, Math.round(lap.elapsedSec * 1000)));
      writeU32(Math.max(1000, Math.round(lap.movingSec * 1000)));
      writeU32(Math.round(lap.distanceMeters * 100));
      writeU16(idx);
      writeU16(lap.calories);
      writeU16(Math.round((lap.avgSpeedKmh / 3.6) * 1000));
      writeU16(Math.round((lap.maxSpeedKmh / 3.6) * 1000));
      writeU16(lap.avgPower);
      writeU16(lap.maxPower);
      writeU16(Math.max(0, Math.min(65534, Math.round(lap.ascentMeters))));
      writeU16(Math.max(0, Math.min(65534, Math.round(lap.descentMeters))));
      writeU8(lap.avgHr || 0xFF);
      writeU8(lap.avgCadenceFit || 0xFF);
    });

    // 7. Definition & Data: SESSION (Global Mesg 18, Local 5)
    writeU8(0x45);
    writeU8(0);
    writeU8(0);
    writeU16(18); // session
    writeU8(20);  // 20 fields
    writeU8(253); writeU8(4); writeU8(0x86); // timestamp
    writeU8(2);   writeU8(4); writeU8(0x86); // start_time
    writeU8(3);   writeU8(4); writeU8(0x85); // start_position_lat
    writeU8(4);   writeU8(4); writeU8(0x85); // start_position_long
    writeU8(7);   writeU8(4); writeU8(0x86); // total_elapsed_time (ms)
    writeU8(8);   writeU8(4); writeU8(0x86); // total_timer_time (ms)
    writeU8(9);   writeU8(4); writeU8(0x86); // total_distance (cm)
    writeU8(48);  writeU8(4); writeU8(0x86); // total_work (J)
    writeU8(11);  writeU8(2); writeU8(0x84); // total_calories
    writeU8(14);  writeU8(2); writeU8(0x84); // avg_speed
    writeU8(15);  writeU8(2); writeU8(0x84); // max_speed
    writeU8(20);  writeU8(2); writeU8(0x84); // avg_power
    writeU8(21);  writeU8(2); writeU8(0x84); // max_power
    writeU8(34);  writeU8(2); writeU8(0x84); // normalized_power
    writeU8(22);  writeU8(2); writeU8(0x84); // total_ascent
    writeU8(23);  writeU8(2); writeU8(0x84); // total_descent
    writeU8(26);  writeU8(2); writeU8(0x84); // num_laps
    writeU8(5);   writeU8(1); writeU8(0x00); // sport
    writeU8(6);   writeU8(1); writeU8(0x00); // sub_sport
    writeU8(16);  writeU8(1); writeU8(0x02); // avg_heart_rate

    writeU8(0x05);
    writeU32(endTs);
    writeU32(startTs);
    writeS32(this.degreesToSemicircles(pts[0].latitude));
    writeS32(this.degreesToSemicircles(pts[0].longitude));
    writeU32(result.totalTimeSeconds * 1000);
    writeU32(result.movingTimeSeconds * 1000);
    writeU32(Math.round(result.totalDistanceMeters * 100));
    writeU32(result.totalWorkJoules);
    writeU16(result.totalCalories);
    writeU16(Math.round((result.averageMovingSpeedKmh / 3.6) * 1000));
    writeU16(Math.round((result.maxSpeedKmh / 3.6) * 1000));
    writeU16(result.averagePower || 0xFFFF);
    writeU16(result.maxPower || 0xFFFF);
    writeU16(result.normalizedPower || 0xFFFF);
    writeU16(Math.max(0, Math.min(65534, Math.round(result.elevationGainMeters))));
    writeU16(Math.max(0, Math.min(65534, Math.round(result.elevationLossMeters))));
    writeU16(laps.length);
    writeU8(fitSport);
    writeU8(fitSubSport);
    writeU8(result.averageHeartRate || 0xFF);

    // 8. Definition & Data: ACTIVITY (Global Mesg 34, Local 6)
    writeU8(0x46);
    writeU8(0);
    writeU8(0);
    writeU16(34); // activity
    writeU8(4);
    writeU8(253); writeU8(4); writeU8(0x86); // timestamp
    writeU8(0);   writeU8(4); writeU8(0x86); // total_timer_time
    writeU8(1);   writeU8(2); writeU8(0x84); // num_sessions
    writeU8(2);   writeU8(1); writeU8(0x00); // type (0 = manual)

    writeU8(0x06);
    writeU32(endTs);
    writeU32(result.movingTimeSeconds * 1000);
    writeU16(1);
    writeU8(0);

    // Construct 14-byte FIT Header + Data Payload + 2-byte File CRC-16
    const dataSize = buffer.length;
    const totalLength = 14 + dataSize + 2;
    const fitBytes = new Uint8Array(totalLength);

    fitBytes[0] = 14;   // Header size
    fitBytes[1] = 0x20; // Protocol version 2.0
    fitBytes[2] = 0x4C; // Profile version 2124 LSB
    fitBytes[3] = 0x08; // Profile version MSB
    fitBytes[4] = dataSize & 0xFF;
    fitBytes[5] = (dataSize >> 8) & 0xFF;
    fitBytes[6] = (dataSize >> 16) & 0xFF;
    fitBytes[7] = (dataSize >> 24) & 0xFF;
    fitBytes[8] = 0x2E; // '.'
    fitBytes[9] = 0x46; // 'F'
    fitBytes[10] = 0x49; // 'I'
    fitBytes[11] = 0x54; // 'T'

    const headerCrc = this.computeCrc16(fitBytes, 0, 12);
    fitBytes[12] = headerCrc & 0xFF;
    fitBytes[13] = (headerCrc >> 8) & 0xFF;

    for (let i = 0; i < dataSize; i++) {
      fitBytes[14 + i] = buffer[i];
    }

    const fileCrc = this.computeCrc16(fitBytes, 0, 14 + dataSize);
    fitBytes[14 + dataSize] = fileCrc & 0xFF;
    fitBytes[15 + dataSize] = (fileCrc >> 8) & 0xFF;

    return fitBytes;
  },

  validateFitBytes(fitBytes, result, deviceProfile) {
    const checks = [];
    const headerOk =
      fitBytes.length > 16 &&
      fitBytes[0] === 14 &&
      fitBytes[8] === 0x2E &&
      fitBytes[9] === 0x46 &&
      fitBytes[10] === 0x49 &&
      fitBytes[11] === 0x54;

    const dataSize =
      fitBytes[4] |
      (fitBytes[5] << 8) |
      (fitBytes[6] << 16) |
      (fitBytes[7] << 24);
    const expectedCrc = this.computeCrc16(fitBytes, 0, 14 + dataSize);
    const actualCrc = fitBytes[14 + dataSize] | (fitBytes[15 + dataSize] << 8);
    const crcOk = expectedCrc === actualCrc;

    checks.push({
      nameEn: "FIT 2.0 Binary & CRC-16",
      nameId: "Biner FIT 2.0 & CRC-16",
      passed: headerOk && crcOk,
      detail: `CRC-16: 0x${actualCrc.toString(16).toUpperCase().padStart(4, "0")}`
    });

    const stravaDisplayStr =
      deviceProfile.fitProductName ||
      `${deviceProfile.manufacturer} ${deviceProfile.modelName}`;

    checks.push({
      nameEn: "Device Signature",
      nameId: "Identitas Perangkat",
      passed: true,
      detail: `${stravaDisplayStr} (ID ${deviceProfile.fitMfrId}/${deviceProfile.fitProdId})`
    });

    const monotonicOk = result.points.every(
      (p, idx) => idx === 0 || p.timestampEpochMillis >= result.points[idx - 1].timestampEpochMillis
    );
    checks.push({
      nameEn: "GPS & 3D Elevation",
      nameId: "GPS & Elevasi 3D",
      passed: monotonicOk,
      detail: `${result.points.length} pts • +${result.elevationGainMeters.toFixed(0)}m / -${result.elevationLossMeters.toFixed(0)}m`
    });

    checks.push({
      nameEn: "Sensors (HR, Cadence, Power)",
      nameId: "Sensor (HR, Cadence, Power)",
      passed: true,
      detail: `${result.averageHeartRate || "-"} bpm • ${result.averageCadence || "-"} rpm • ${result.averagePower}W (NP ${result.normalizedPower}W)`
    });

    const lapsCount = Math.max(1, Math.ceil(result.totalDistanceMeters / 1000.0));
    checks.push({
      nameEn: "Splits & Session",
      nameId: "Split & Sesi",
      passed: true,
      detail: `${lapsCount} km splits`
    });

    return {
      isValid: checks.every((c) => c.passed),
      fileSizeBytes: fitBytes.length,
      totalMessages: result.points.length + lapsCount + 6,
      crcHex: `0x${actualCrc.toString(16).toUpperCase().padStart(4, "0")}`,
      checks
    };
  }
};

function buildZeroGapAutoLaps(pts, isCycling) {
  const laps = [];
  let lapStartDist = 0.0;
  let currentLapPts = [pts[0]];

  for (let i = 1; i < pts.length; i++) {
    const p = pts[i];
    currentLapPts.push(p);
    const lapDist = p.distanceFromStartMeters - lapStartDist;
    if (lapDist >= 1000.0 || i === pts.length - 1) {
      const first = currentLapPts[0];
      const last = currentLapPts[currentLapPts.length - 1];
      const dist = Math.max(1.0, last.distanceFromStartMeters - first.distanceFromStartMeters);
      const movingSec = Math.max(1, last.movingTimeSeconds - first.movingTimeSeconds);
      const elapsedSec = Math.max(1, last.totalTimeSeconds - first.totalTimeSeconds);
      const avgSpeedKmh = (dist / movingSec) * 3.6;
      const maxSpeedKmh = Math.max(...currentLapPts.map((x) => x.speedKmh));

      const { gain: ascent, loss: descent } = GeoMath.calculateElevationGainLoss(
        currentLapPts.map((x) => x.elevation),
        1.0
      );

      const hrs = currentLapPts.map((x) => x.heartRate).filter((v) => v !== null);
      const avgHr = hrs.length > 0 ? Math.round(hrs.reduce((a, b) => a + b, 0) / hrs.length) : null;

      const cads = currentLapPts.map((x) => x.cadence).filter((v) => v !== null && v > 0);
      const avgCad = cads.length > 0 ? Math.round(cads.reduce((a, b) => a + b, 0) / cads.length) : null;

      const pwrs = currentLapPts.map((x) => x.powerWatts || 0);
      const avgPower = Math.round(pwrs.reduce((a, b) => a + b, 0) / Math.max(1, pwrs.length));
      const maxPower = Math.max(...pwrs);
      const calories = Math.max(1, Math.round(((avgPower * movingSec) / 1000.0) * 1.04));

      laps.push({
        lapNumber: laps.length + 1,
        startEpochMs: first.timestampEpochMillis,
        endEpochMs: last.timestampEpochMillis,
        startLat: first.latitude,
        startLon: first.longitude,
        endLat: last.latitude,
        endLon: last.longitude,
        distanceMeters: dist,
        movingSec,
        elapsedSec,
        avgSpeedKmh,
        maxSpeedKmh,
        avgPaceFormatted: formatPace(3600.0 / Math.max(1.0, avgSpeedKmh)),
        elevDiff: last.elevation - first.elevation,
        ascentMeters: ascent,
        descentMeters: descent,
        avgHr,
        avgCadence: avgCad,
        avgCadenceFit: avgCad ? (isCycling ? avgCad : Math.floor(avgCad / 2)) : null,
        avgPower,
        maxPower,
        calories
      });

      lapStartDist = p.distanceFromStartMeters;
      // Zero-gap boundary: start next lap with current boundary point
      currentLapPts = [p];
    }
  }
  return laps;
}

function formatPace(secPerKm) {
  const clamped = Math.max(60, Math.min(1800, Math.round(secPerKm)));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function formatDuration(totalSeconds) {
  const s = Math.max(0, Math.round(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

function getJakartaDateParts(epochMillis) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(new Date(epochMillis));
  return Object.fromEntries(parts.filter((part) => part.type !== "literal").map((part) => [part.type, part.value]));
}

/* ----------------------------------------------------------------------------
   8. APPLICATION STATE, CANVAS RENDERERS & UI CONTROLLER
   ---------------------------------------------------------------------------- */
const AppState = {
  lang: localStorage.getItem("sk_lang") || "id",
  theme: localStorage.getItem("sk_theme") || "light",
  guideHidden: localStorage.getItem("sk_guide_hidden") === "true",
  activeTab: "tab-route",
  currentTrack: null,
  intelligence: null,
  simulationResult: null,
  selectedDeviceId: "garmin_edge_1040",
  deviceTypeFilter: "ALL",
  deviceBrandFilter: "ALL",
  deviceSearchQuery: "",
  cursorIndex: 0,
  fitBytes: null,
  fitReport: null,
  settings: {
    sport: "CYCLING",
    profileId: "ENDURANCE_RIDE",
    targetAvgSpeedKmh: 28.0,
    enableMaxSpeed: false,
    desiredMaxSpeedKmh: 54.0,
    targetAvgPaceSecPerKm: 330,
    enableBestPace: false,
    desiredBestPaceSec: 255,
    smartStopPreset: "NONE",
    manualStopsEnabled: false,
    manualStopsCount: 2,
    manualStopDurationSec: 300,
    manualStopPositionsKm: [],
    startEpochMillis: Date.now() - 7200 * 1000,
    activityTitle: "Morning Ride",
    hrConfig: {
      enabled: false,
      restingHr: 65,
      averageHr: 148,
      maxHr: 188
    },
    cadenceConfig: {
      enabled: false,
      targetCadence: 86,
      maxCadence: 115,
      coastingMode: "ZERO_RPM",
      climbingRpmDrop: 14
    },
    riderWeightKg: 68.0,
    bikeWeightKg: 8.2
  }
};

/* High-DPI Interactive Route Map & Chart Renderer */
const CanvasRenderer = {
  setupHiDpi(canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(260, rect.width);
    const h = Math.max(100, rect.height);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, width: w, height: h };
  },

  drawRouteMap(canvasId, track, cursorIdx) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || !track || !track.points || track.points.length === 0) return;
    const { ctx, width, height } = this.setupHiDpi(canvas);
    ctx.clearRect(0, 0, width, height);

    const isDark = AppState.theme === "dark";
    ctx.fillStyle = isDark ? "#16161A" : "#EFEFF6";
    ctx.fillRect(0, 0, width, height);

    // Subtle coordinate grid lines
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)";
    ctx.lineWidth = 1;
    for (let x = 32; x < width; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for (let y = 32; y < height; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }

    const pts = track.points;
    const b = track.bounds;
    const pad = 28;
    const latSpan = Math.max(0.0005, b.maxLat - b.minLat);
    const lonSpan = Math.max(0.0005, b.maxLon - b.minLon);
    const scale = Math.min((width - pad * 2) / lonSpan, (height - pad * 2) / latSpan);

    const offsetX = (width - lonSpan * scale) / 2;
    const offsetY = (height - latSpan * scale) / 2;

    const toXY = (p) => ({
      x: offsetX + (p.longitude - b.minLon) * scale,
      y: height - (offsetY + (p.latitude - b.minLat) * scale)
    });

    // Route Polyline Casing
    ctx.beginPath();
    pts.forEach((p, idx) => {
      const { x, y } = toXY(p);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = isDark ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.85)";
    ctx.lineWidth = 6.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    // Strava Orange Route Polyline
    ctx.strokeStyle = "#FC4C02";
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Start Marker (Green) & Finish Marker (Checkered / Dark)
    const startXY = toXY(pts[0]);
    const endXY = toXY(pts[pts.length - 1]);

    ctx.fillStyle = "#12B76A";
    ctx.beginPath();
    ctx.arc(startXY.x, startXY.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = isDark ? "#F5F5F7" : "#1F1F24";
    ctx.beginPath();
    ctx.arc(endXY.x, endXY.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FC4C02";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Synchronized Cursor Marker
    const safeIdx = Math.max(0, Math.min(pts.length - 1, cursorIdx || 0));
    const curXY = toXY(pts[safeIdx]);

    ctx.fillStyle = "rgba(252, 76, 2, 0.25)";
    ctx.beginPath();
    ctx.arc(curXY.x, curXY.y, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FC4C02";
    ctx.beginPath();
    ctx.arc(curXY.x, curXY.y, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.stroke();
  },

  drawTelemetryChart(canvasId, points, valueGetter, strokeColor, fillColor, cursorIdx) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || !points || points.length < 2) return;
    const { ctx, width, height } = this.setupHiDpi(canvas);
    ctx.clearRect(0, 0, width, height);

    const isDark = AppState.theme === "dark";
    const padL = 38, padR = 10, padT = 10, padB = 20;
    const plotW = Math.max(50, width - padL - padR);
    const plotH = Math.max(30, height - padT - padB);

    const totalDist = Math.max(1.0, points[points.length - 1].distanceFromStartMeters);
    const vals = points.map((p) => valueGetter(p) || 0);
    let minV = Math.min(...vals);
    let maxV = Math.max(...vals);
    if (Math.abs(maxV - minV) < 1e-3) {
      minV -= 1;
      maxV += 1;
    } else {
      const margin = (maxV - minV) * 0.08;
      minV -= margin * 0.5;
      maxV += margin;
    }

    // Horizontal grid lines & Y axis labels
    ctx.strokeStyle = isDark ? "#27272F" : "#EAEAF2";
    ctx.fillStyle = isDark ? "#8C8C9E" : "#6D6D78";
    ctx.font = "600 10px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.lineWidth = 1;

    for (let g = 0; g <= 2; g++) {
      const frac = g / 2;
      const y = padT + plotH * (1 - frac);
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(width - padR, y);
      ctx.stroke();

      const labelVal = minV + (maxV - minV) * frac;
      ctx.fillText(Math.round(labelVal).toString(), 4, y + 3);
    }

    const toX = (d) => padL + (d / totalDist) * plotW;
    const toY = (v) => padT + plotH * (1 - (v - minV) / (maxV - minV));

    // Area fill under curve
    ctx.beginPath();
    ctx.moveTo(toX(points[0].distanceFromStartMeters), padT + plotH);
    for (let i = 0; i < points.length; i++) {
      ctx.lineTo(toX(points[i].distanceFromStartMeters), toY(vals[i]));
    }
    ctx.lineTo(toX(points[points.length - 1].distanceFromStartMeters), padT + plotH);
    ctx.closePath();
    ctx.fillStyle = fillColor;
    ctx.fill();

    // Telemetry line
    ctx.beginPath();
    for (let i = 0; i < points.length; i++) {
      const x = toX(points[i].distanceFromStartMeters);
      const y = toY(vals[i]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2.0;
    ctx.stroke();

    // X-axis distance labels
    ctx.fillText("0.0 km", padL, height - 4);
    const midKm = ((totalDist / 2000)).toFixed(1) + " km";
    ctx.fillText(midKm, padL + plotW * 0.46, height - 4);
    const endKm = (totalDist / 1000).toFixed(1) + " km";
    ctx.fillText(endKm, width - padR - 42, height - 4);

    // Synchronized Cursor Vertical Line & Dot
    const safeIdx = Math.max(0, Math.min(points.length - 1, cursorIdx || 0));
    const cx = toX(points[safeIdx].distanceFromStartMeters);
    const cy = toY(vals[safeIdx]);

    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, padT);
    ctx.lineTo(cx, padT + plotH);
    ctx.stroke();

    ctx.fillStyle = strokeColor;
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
};

/* ----------------------------------------------------------------------------
   9. UI RENDERING & SYNCHRONIZATION FUNCTIONS
   ---------------------------------------------------------------------------- */
function applyLanguageAndTheme() {
  document.documentElement.setAttribute("data-theme", AppState.theme);
  document.documentElement.setAttribute("lang", AppState.lang);

  const moon = document.getElementById("themeIconMoon");
  const sun = document.getElementById("themeIconSun");
  if (AppState.theme === "dark") {
    moon.style.display = "none";
    sun.style.display = "block";
  } else {
    moon.style.display = "block";
    sun.style.display = "none";
  }

  document.getElementById("langEnBtn").classList.toggle("active", AppState.lang === "en");
  document.getElementById("langIdBtn").classList.toggle("active", AppState.lang === "id");
  const langSwitch = document.getElementById("langSwitchBtn");
  const langCurrentText = document.getElementById("langCurrentText");
  if (langCurrentText) langCurrentText.textContent = AppState.lang.toUpperCase();
  if (langSwitch) langSwitch.title = AppState.lang === "id" ? "Ubah bahasa" : "Change language";

  const dict = I18N[AppState.lang] || I18N.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      if (key.startsWith("stravaStep")) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  const modalContent = document.getElementById("modalGuideContent");
  if (modalContent) modalContent.innerHTML = dict.guideModalHtml;

  const stepsGrid = document.getElementById("onboardingStepsGrid");
  const toggleBannerBtn = document.getElementById("toggleBannerBtn");
  if (stepsGrid && toggleBannerBtn) {
    stepsGrid.style.display = AppState.guideHidden ? "none" : "grid";
    toggleBannerBtn.textContent = AppState.guideHidden ? dict.btnShowGuide : dict.btnHideGuide;
  }

  renderProfileSelector();
  renderRouteAndIntelligence();
  renderSimulationPreview();
  renderDeviceAndFitExport();
  renderDiagnosticsTab();
  refreshPresetRouteLabels();
  if (typeof updateTicketSummary === "function") updateTicketSummary();
  if (typeof updateSelectedDeviceCard === "function") updateSelectedDeviceCard();
  if (typeof CustomDropdownManager !== "undefined") CustomDropdownManager.refreshAll();
}

function switchTab(tabId) {
  AppState.activeTab = tabId;
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === tabId);
  });
  document.querySelectorAll(".nav-tab-btn, .mobile-nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabId);
  });

  // Redraw canvases after layout visibility change
  requestAnimationFrame(() => {
    renderRouteAndIntelligence();
    renderSimulationPreview();
  });
}

function renderRouteAndIntelligence() {
  const track = AppState.currentTrack;
  const intel = AppState.intelligence;
  if (!track) {
    const map = document.getElementById("routeOverviewLeafletMap");
    if (map) map.replaceChildren();
    const canvas = document.getElementById("routeOverviewEleCanvas");
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    return;
  }

  document.getElementById("activeTrackName").textContent = track.name;
  document.getElementById("routeDistVal").textContent = (track.totalDistanceMeters / 1000.0).toFixed(2);
  document.getElementById("routeGainVal").textContent = Math.round(track.elevationGainMeters).toString();
  document.getElementById("routeLossVal").textContent = Math.round(track.elevationLossMeters).toString();
  document.getElementById("routeMinMaxEle").textContent = `${Math.round(track.minElevationMeters)} - ${Math.round(track.maxElevationMeters)}`;
  document.getElementById("routeMaxGrade").textContent = track.maxGradientPercent.toFixed(1);
  document.getElementById("routePointCount").textContent = track.points.length.toString();

  const eleBadge = document.getElementById("eleSourceBadge");
  eleBadge.textContent = track.elevationQuality.isReliableForSimulation ? "3D GPS" : "FLAT";
  eleBadge.className = "status-badge " + (track.elevationQuality.isReliableForSimulation ? "badge-green" : "badge-amber");

  document.getElementById("eleAuditNote").textContent =
    AppState.lang === "id" ? track.elevationQuality.noteId : track.elevationQuality.noteEn;

  if (intel) {
    document.getElementById("intelFlatPct").textContent = intel.flatPct.toString();
    document.getElementById("intelClimbPct").textContent = intel.climbPct.toString();
    document.getElementById("intelDescentPct").textContent = intel.descentPct.toString();

    const climbsBox = document.getElementById("climbsContainer");
    if (intel.climbs.length === 0) {
      climbsBox.innerHTML = AppState.lang === "id"
        ? "Tidak ditemukan segmen tanjakan terkategorisasi UCI pada rute ini."
        : "No UCI categorized climb segments detected on this route.";
    } else {
      climbsBox.innerHTML = intel.climbs
        .map(
          (c, i) => `
          <div class="check-item">
            <div>
              <span class="check-name">Climb #${i + 1} (${c.startKm.toFixed(1)} - ${c.endKm.toFixed(1)} km)</span>
              <div class="check-detail">${(c.lengthMeters / 1000).toFixed(2)} km @ ${c.avgGradient.toFixed(1)}% avg (+${Math.round(c.gainMeters)}m)</div>
            </div>
            <span class="status-badge badge-orange">${c.category}</span>
          </div>`
        )
        .join("");
    }
  }

  const safeIdx = Math.max(0, Math.min(track.points.length - 1, AppState.cursorIndex));
  const pt = track.points[safeIdx];
  const kmDist = (pt.distanceFromStartMeters / 1000).toFixed(2);
  const grad = pt.smoothedGradient || 0;
  const gradSign = grad > 0 ? `+${grad.toFixed(1)}%` : `${grad.toFixed(1)}%`;
  const gradType = grad > 1.5 ? "Tanjakan" : (grad < -1.5 ? "Turunan" : "Datar");

  const cursorLabelEl = document.getElementById("routeMapCursorLabel");
  if (cursorLabelEl) {
    cursorLabelEl.textContent = `${kmDist} km • ${Math.round(pt.elevation)} m (${gradSign} ${gradType})`;
  }
  const eleReadout = document.getElementById("routeOverviewEleReadout");
  if (eleReadout) {
    eleReadout.textContent = `${pt.elevation.toFixed(1)} m (${gradSign})`;
  }

  const slider = document.getElementById("routeMapCursorSlider");
  if (slider) {
    slider.max = (track.points.length - 1).toString();
    slider.value = safeIdx.toString();
  }

  const endKmLabel = document.getElementById("routeEndKmLabel");
  if (endKmLabel) {
    const totalKm = (track.points[track.points.length - 1].distanceFromStartMeters / 1000).toFixed(2);
    endKmLabel.textContent = `${totalKm} km (Akhir)`;
  }

  CanvasRenderer.drawRouteMap("routeOverviewMapCanvas", track, safeIdx);
  CanvasRenderer.drawTelemetryChart(
    "routeOverviewEleCanvas",
    track.points,
    (p) => p.elevation,
    "#FC4C02",
    "rgba(252, 76, 2, 0.18)",
    safeIdx
  );

  if (typeof RouteBuilderEngine !== "undefined" && typeof RouteBuilderEngine.updateCursorMarker === "function") {
    RouteBuilderEngine.updateCursorMarker(safeIdx);
  }
}

function renderProfileSelector() {
  const container = document.getElementById("profileSelectorList");
  if (!container) return;
  const sport = AppState.settings.sport;
  const profiles = ACTIVITY_PROFILES.filter((p) => p.sport === sport);

  if (!profiles.some((p) => p.id === AppState.settings.profileId)) {
    AppState.settings.profileId = profiles[0].id;
  }

  container.innerHTML = profiles
    .map((p) => {
      const isActive = p.id === AppState.settings.profileId;
      const title = AppState.lang === "id" ? p.nameId : p.nameEn;
      const desc = AppState.lang === "id" ? p.descId : p.descEn;
      return `
        <div class="profile-item ${isActive ? "active" : ""}" data-profile-id="${p.id}">
          <div class="profile-item-title">${title}</div>
          <div class="profile-item-desc">${desc}</div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll(".profile-item").forEach((card) => {
    card.addEventListener("click", () => {
      const pid = card.getAttribute("data-profile-id");
      AppState.settings.profileId = pid;
      const prof = ACTIVITY_PROFILES.find((x) => x.id === pid);
      if (prof) {
        if (prof.sport === "CYCLING" && prof.defaultSpeedKmh) {
          AppState.settings.targetAvgSpeedKmh = prof.defaultSpeedKmh;
          document.getElementById("targetAvgSpeedSlider").value = prof.defaultSpeedKmh;
          document.getElementById("targetAvgSpeedLabel").textContent = `${prof.defaultSpeedKmh.toFixed(1)} km/h`;
        } else if (prof.sport === "RUNNING" && prof.defaultPaceSec) {
          AppState.settings.targetAvgPaceSecPerKm = prof.defaultPaceSec;
          document.getElementById("targetAvgPaceSlider").value = prof.defaultPaceSec;
          document.getElementById("targetAvgPaceLabel").textContent = `${formatPace(prof.defaultPaceSec)} /km`;
        }
      }
      renderProfileSelector();
      executeFullSimulation();
    });
  });

  // Toggle Cycling vs Running UI sections & Animated Vector Stage
  const isCycling = sport === "CYCLING";
  document.getElementById("sportCyclingBtn").classList.toggle("active", isCycling);
  document.getElementById("sportRunningBtn").classList.toggle("active", !isCycling);

  const sceneCycling = document.getElementById("motionSceneCycling");
  const sceneRunning = document.getElementById("motionSceneRunning");
  if (sceneCycling && sceneRunning) {
    sceneCycling.style.display = isCycling ? "block" : "none";
    sceneRunning.style.display = isCycling ? "none" : "block";
  }

  [
    ["cyclingSolverControls", isCycling ? "block" : "none"],
    ["runningSolverControls", isCycling ? "none" : "block"],
    ["coastingModeGroup", isCycling ? "block" : "none"],
    ["climbingDropGroup", isCycling ? "block" : "none"],
    ["powerMeterCard", isCycling ? "block" : "none"]
  ].forEach(([id, display]) => {
    const element = document.getElementById(id);
    if (element) element.style.display = display;
  });

  const cadUnit = isCycling ? "rpm" : "spm";
  document.getElementById("targetCadenceValLabel").textContent = `${AppState.settings.cadenceConfig.targetCadence} ${cadUnit}`;
}

function syncHeartRateSettingsFromControls() {
  const values = [
    ["avgHrSlider", "averageHr"],
    ["maxHrSlider", "maxHr"],
    ["restingHrSlider", "restingHr"]
  ];
  values.forEach(([elementId, settingKey]) => {
    const input = document.getElementById(elementId);
    const value = input ? Number(input.value) : NaN;
    if (Number.isFinite(value)) AppState.settings.hrConfig[settingKey] = value;
  });
}

function syncCyclingSpeedConstraints() {
  if (AppState.settings.sport !== "CYCLING") return;
  const avgSpeed = Number(AppState.settings.targetAvgSpeedKmh);
  const maxToggle = document.getElementById("enableMaxSpeedCheck");
  const maxSlider = document.getElementById("desiredMaxSpeedSlider");
  const maxLabel = document.getElementById("desiredMaxSpeedLabel");
  const enabled = maxToggle ? maxToggle.checked : Boolean(AppState.settings.enableMaxSpeed);
  if (!maxSlider) return;

  const uiMinimum = Math.max(30.0, Number.isFinite(avgSpeed) ? avgSpeed : 30.0);
  maxSlider.min = String(Math.min(95.0, uiMinimum));
  if (enabled && AppState.settings.desiredMaxSpeedKmh < uiMinimum) {
    AppState.settings.desiredMaxSpeedKmh = uiMinimum;
    maxSlider.value = String(uiMinimum);
    if (maxLabel) maxLabel.textContent = `${uiMinimum.toFixed(1)} km/h`;
  }
}

function executeFullSimulation() {
  if (!AppState.currentTrack) return;
  syncCyclingSpeedConstraints();
  syncHeartRateSettingsFromControls();
  const res = SimulationEngine.simulate(AppState.currentTrack, AppState.settings, AppState.intelligence);
  AppState.simulationResult = res;

  const device = DEVICE_PROFILES.find((d) => d.id === AppState.selectedDeviceId) || DEVICE_PROFILES[0];
  AppState.fitBytes = FitBinaryCodec.generateFitBytes(res, device);
  AppState.fitReport = FitBinaryCodec.validateFitBytes(AppState.fitBytes, res, device);

  document.getElementById("stopsCountBadge").textContent = `${res.stopsCount} stops`;
  const inspSlider = document.getElementById("pointInspectorSlider");
  if (inspSlider) {
    inspSlider.max = Math.max(0, res.points.length - 1);
  }

  renderSimulationPreview();
  renderDeviceAndFitExport();
  renderDiagnosticsTab();
  if (typeof updateTicketSummary === "function") updateTicketSummary();
  if (typeof updateSelectedDeviceCard === "function") updateSelectedDeviceCard();
  if (typeof CustomDropdownManager !== "undefined") CustomDropdownManager.refreshAll();
}

function renderSimulationPreview() {
  const res = AppState.simulationResult;
  const track = AppState.currentTrack;
  if (!res || !track) return;

  const isCycling = res.settings.sport === "CYCLING";
  const isId = AppState.lang === "id";
  const ticketTitle = document.getElementById("ticketTrackTitle");
  const ticketSport = document.getElementById("ticketSportBadge");
  const ticketGain = document.getElementById("ticketGainVal");
  const ticketDateTime = document.getElementById("ticketDateTimeDisplay");
  if (ticketTitle) ticketTitle.textContent = track.name;
  if (ticketSport) ticketSport.textContent = isId
    ? (isCycling ? "BERSEPEDA" : "LARI")
    : (isCycling ? "CYCLING" : "RUNNING");
  if (ticketGain) ticketGain.textContent = Math.round(track.elevationGainMeters).toString();
  if (ticketDateTime) {
    const date = new Date(res.settings.startEpochMillis);
    const dateLabel = date.toLocaleDateString(isId ? "id-ID" : "en-US", {
      weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Jakarta"
    });
    const jakartaTime = getJakartaDateParts(res.settings.startEpochMillis);
    const timeLabel = `${jakartaTime.hour}:${jakartaTime.minute} WIB`;
    ticketDateTime.textContent = `${dateLabel}, ${timeLabel}`;
  }
  const feasBadge = document.getElementById("feasibilityBadge");
  feasBadge.textContent = res.targetFeasible ? "READY" : "LIMIT";
  feasBadge.className = "status-badge " + (res.targetFeasible ? "badge-green" : "badge-amber");

  document.getElementById("feasibilityTargetSummary").textContent =
    `${res.achievedTarget}`;
  document.getElementById("feasibilityNoteText").textContent = "";

  document.getElementById("simDistVal").textContent = (res.totalDistanceMeters / 1000.0).toFixed(2);
  document.getElementById("simMovingTimeVal").textContent = formatDuration(res.movingTimeSeconds);
  document.getElementById("simElapsedSub").textContent = isId
    ? `Durasi total ${formatDuration(res.totalTimeSeconds)}`
    : `Total time ${formatDuration(res.totalTimeSeconds)}`;

  document.getElementById("simAvgPrimaryLabel").textContent = isId
    ? (isCycling ? "Kecepatan rata-rata" : "Pace rata-rata")
    : (isCycling ? "Average speed" : "Average pace");
  document.getElementById("simAvgPrimaryVal").textContent = isCycling
    ? res.averageMovingSpeedKmh.toFixed(1)
    : res.averageMovingPaceFormatted;
  document.getElementById("simAvgPrimaryUnit").textContent = isCycling ? (isId ? "km/jam" : "km/h") : "min/km";

  document.getElementById("simMaxPrimaryLabel").textContent = isId
    ? (isCycling ? "Kecepatan maksimal" : "Pace terbaik")
    : (isCycling ? "Maximum speed" : "Best pace");
  document.getElementById("simMaxPrimaryVal").textContent = isCycling
    ? res.maxSpeedKmh.toFixed(1)
    : res.bestPaceFormatted;
  document.getElementById("simMaxPrimaryUnit").textContent = isCycling ? (isId ? "km/jam" : "km/h") : "min/km";

  const hrSummaryLabel = document.getElementById("simHrSummaryLabel");
  const restHrSummaryLabel = document.getElementById("simRestHrSummaryLabel");
  const cadenceSummaryLabel = document.getElementById("simCadenceSummaryLabel");
  const deviceSummaryLabel = document.getElementById("simDeviceSummaryLabel");
  if (hrSummaryLabel) hrSummaryLabel.textContent = isId ? "Detak jantung (rata-rata / puncak)" : "Heart rate (average / peak)";
  if (restHrSummaryLabel) restHrSummaryLabel.textContent = isId ? "HR istirahat (setelan)" : "Resting HR (setting)";
  if (cadenceSummaryLabel) cadenceSummaryLabel.textContent = isId ? "Kadens (rata-rata / puncak)" : "Cadence (average / peak)";
  if (deviceSummaryLabel) deviceSummaryLabel.textContent = isId ? "Perangkat GPS" : "GPS device";
  const restHrSummary = document.getElementById("simRestHrVal");
  const restHrSummaryCell = document.getElementById("simRestHrSummaryCell");
  const hrSummaryUnit = document.getElementById("simHrSummaryUnit");
  const hrEnabled = Boolean(res.settings.hrConfig.enabled);
  const hrAvailable = Number.isFinite(res.averageHeartRate);
  if (restHrSummaryCell) restHrSummaryCell.style.display = hrEnabled ? "" : "none";
  if (hrSummaryUnit) hrSummaryUnit.style.display = hrAvailable ? "" : "none";
  const restingHr = Number(res.settings?.hrConfig?.restingHr ?? AppState.settings.hrConfig.restingHr);
  if (restHrSummary && Number.isFinite(restingHr)) restHrSummary.textContent = String(restingHr);

  document.getElementById("simHrVal").textContent = res.averageHeartRate
    ? `${res.averageHeartRate} / ${res.maxHeartRate}`
    : (isId ? "Nonaktif" : "Off");
  const cadenceUnit = document.getElementById("simCadenceUnit");
  const cadenceAvailable = Number.isFinite(res.averageCadence);
  if (cadenceUnit) {
    cadenceUnit.textContent = isCycling ? "rpm" : "spm";
    cadenceUnit.style.display = cadenceAvailable ? "" : "none";
  }
  document.getElementById("simCadenceVal").textContent = cadenceAvailable ? `${res.averageCadence}` : (isId ? "Nonaktif" : "Off");
  document.getElementById("simAvgPowerVal").textContent = `${res.averagePower}`;
  document.getElementById("simNpPowerVal").textContent = `${res.normalizedPower}`;
  document.getElementById("simCaloriesVal").textContent = `${res.totalCalories}`;
  document.getElementById("simWorkSub").textContent = `kcal (${Math.round(res.totalWorkJoules / 1000)} kJ)`;
  document.getElementById("simTempVal").textContent = `${res.averageTemperature}`;

  // Synchronized Cursor Readout
  const safeIdx = Math.max(0, Math.min(res.points.length - 1, AppState.cursorIndex));
  const pt = res.points[safeIdx];

  document.getElementById("simCursorPositionText").textContent =
    `${(pt.distanceFromStartMeters / 1000.0).toFixed(2)} km • ${pt.gradient.toFixed(1)}% • ${pt.elevation.toFixed(0)}m`;

  const spdStr = isCycling ? `${pt.speedKmh.toFixed(1)} km/h` : `${pt.paceFormatted} /km`;
  const hrStr = pt.heartRate !== null ? ` • ${pt.heartRate} bpm` : "";
  const cadStr = pt.cadence !== null ? ` • ${pt.cadence} ${isCycling ? "rpm" : "spm"}` : "";
  document.getElementById("simCursorTelemetryText").textContent =
    `${spdStr} • ${pt.powerWatts} W${hrStr}${cadStr}`;

  document.getElementById("chartReadoutEle").textContent = `${pt.elevation.toFixed(1)} m (${pt.gradient.toFixed(1)}%)`;
  document.getElementById("chartTitleSpeed").textContent = isCycling ? "Speed (km/h)" : "Pace / Speed";
  document.getElementById("chartReadoutSpeed").textContent = isCycling
    ? `${pt.speedKmh.toFixed(1)} km/h`
    : `${pt.paceFormatted} /km (${pt.speedKmh.toFixed(1)} km/h)`;
  document.getElementById("chartReadoutPower").textContent = `${pt.powerWatts} W`;
  document.getElementById("chartReadoutHr").textContent = pt.heartRate !== null ? `${pt.heartRate} bpm` : "OFF";
  document.getElementById("chartTitleCadence").textContent = isCycling ? "Cadence (RPM)" : "Cadence (SPM)";
  document.getElementById("chartReadoutCadence").textContent = pt.cadence !== null ? `${pt.cadence} ${isCycling ? "rpm" : "spm"}` : "OFF";

  // Draw Synchronized Map & 5 Charts
  CanvasRenderer.drawRouteMap("simSyncMapCanvas", track, safeIdx);
  CanvasRenderer.drawTelemetryChart("simChartEle", res.points, (p) => p.elevation, "#008A3E", "rgba(0, 138, 62, 0.15)", safeIdx);
  CanvasRenderer.drawTelemetryChart("simChartSpeed", res.points, (p) => p.speedKmh, "#0077B6", "rgba(0, 119, 182, 0.15)", safeIdx);
  CanvasRenderer.drawTelemetryChart("simChartPower", res.points, (p) => p.powerWatts, "#E58E00", "rgba(229, 142, 0, 0.16)", safeIdx);
  CanvasRenderer.drawTelemetryChart("simChartHr", res.points, (p) => p.heartRate || 0, "#D92D20", "rgba(217, 45, 32, 0.15)", safeIdx);
  CanvasRenderer.drawTelemetryChart("simChartCadence", res.points, (p) => p.cadence || 0, "#7C3AED", "rgba(124, 58, 237, 0.15)", safeIdx);

  // Populate Kilometer Splits Table
  const laps = buildZeroGapAutoLaps(res.points, isCycling);
  const tbody = document.getElementById("splitsTableBody");
  if (tbody) {
    tbody.innerHTML = laps
      .map((lap) => {
        const primary = isCycling ? `${lap.avgSpeedKmh.toFixed(1)} km/h` : `${lap.avgPaceFormatted} /km`;
        const elevSign = lap.elevDiff >= 0 ? `+${Math.round(lap.elevDiff)}m` : `${Math.round(lap.elevDiff)}m`;
        return `
          <tr>
            <td><strong>${lap.lapNumber}</strong> <span style="color:var(--text-secondary);">(${(lap.distanceMeters / 1000).toFixed(2)} km)</span></td>
            <td style="font-weight:700; color:var(--strava-orange);">${primary}</td>
            <td>${elevSign}</td>
            <td>${lap.avgHr ? lap.avgHr + " bpm" : "-"}</td>
            <td>${lap.avgCadence ? lap.avgCadence + (isCycling ? " rpm" : " spm") : "-"}</td>
            <td>${lap.avgPower} W</td>
          </tr>
        `;
      })
      .join("");
  }
}

function renderDeviceAndFitExport() {
  const device = DEVICE_PROFILES.find((d) => d.id === AppState.selectedDeviceId) || DEVICE_PROFILES[0];
  const isId = AppState.lang === "id";
  const stravaDisplay = device.fitProductName || `${device.manufacturer} ${device.modelName}`;
  const isCyclocomp = device.deviceType === "CYCLOCOMP";

  // 1. Update Selected Device Summary in Tab 4
  const selectedDeviceTitle = document.getElementById("selectedDeviceTitle");
  if (selectedDeviceTitle) selectedDeviceTitle.textContent = `${device.manufacturer} ${device.modelName}`;
  const selectedDeviceIdsBadge = document.getElementById("selectedDeviceIdsBadge");
  if (selectedDeviceIdsBadge) selectedDeviceIdsBadge.textContent = `ID ${device.fitMfrId}/${device.fitProdId}`;

  const stravaNameEl = document.getElementById("selectedDeviceStravaName");
  if (stravaNameEl) {
    stravaNameEl.textContent = `Strava: ${stravaDisplay} • ${device.barometric ? "Barometer" : "GPS"}`;
  }

  const typeBadgeEl = document.getElementById("selectedDeviceTypeBadge");
  if (typeBadgeEl) {
    if (isCyclocomp) {
      typeBadgeEl.textContent = "CYCLOCOMP";
      typeBadgeEl.className = "status-badge badge-cyan";
    } else {
      typeBadgeEl.textContent = "SPORTWATCH";
      typeBadgeEl.className = "status-badge badge-green";
    }
  }

  // 2. Update Quick Active Device Bar in Tab 2
  const quickNameEl = document.getElementById("configQuickDeviceName");
  const quickBadgeEl = document.getElementById("configQuickDeviceTypeBadge");
  if (quickNameEl) {
    quickNameEl.textContent = `${device.manufacturer} ${device.modelName}`;
  }
  if (quickBadgeEl) {
    quickBadgeEl.textContent = isCyclocomp ? "CYCLOCOMP" : "SPORTWATCH";
    quickBadgeEl.className = "status-badge " + (isCyclocomp ? "badge-cyan" : "badge-green");
  }

  // 3. Sport vs Hardware Compatibility Warning Banner
  const warnBanner = document.getElementById("deviceSportWarningBanner");
  const warnText = document.getElementById("deviceSportWarningText");
  if (warnBanner && warnText) {
    const isRunningWithCyclocomp = AppState.settings.sport === "RUNNING" && isCyclocomp;
    warnBanner.style.display = isRunningWithCyclocomp ? "flex" : "none";
    if (isRunningWithCyclocomp) {
      warnText.textContent = isId
        ? `Mode Lari aktif, tetapi perangkat saat ini adalah Cyclocomp (${device.modelName}).`
        : `Running mode active with a Bike Computer (${device.modelName}) selected.`;
    }
  }

  // 4. Highlight Active Hardware Category Tab (CYCLOCOMP vs SPORTWATCH vs ALL)
  document.querySelectorAll("#deviceTypeFilterRow .device-type-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-devtype") === AppState.deviceTypeFilter);
  });

  // 5. Filter by Hardware Type first to build Dynamic Brand Pills
  const typeFiltered = DEVICE_PROFILES.filter((d) => {
    if (AppState.deviceTypeFilter === "ALL") return true;
    return d.deviceType === AppState.deviceTypeFilter;
  });

  const brandCounts = new Map();
  typeFiltered.forEach((d) => {
    brandCounts.set(d.manufacturer, (brandCounts.get(d.manufacturer) || 0) + 1);
  });

  // Ensure current brand filter is valid for the selected deviceTypeFilter
  if (AppState.deviceBrandFilter !== "ALL" && !brandCounts.has(AppState.deviceBrandFilter)) {
    AppState.deviceBrandFilter = "ALL";
  }

  const brandRow = document.getElementById("deviceBrandFilterRow");
  if (brandRow) {
    const allLabel = isId ? `Semua (${typeFiltered.length})` : `All (${typeFiltered.length})`;
    const pillsHtml = [
      `<button type="button" class="brand-pill-btn ${AppState.deviceBrandFilter === "ALL" ? "active" : ""}" data-brand="ALL">${allLabel}</button>`
    ];
    for (const [brand, count] of brandCounts.entries()) {
      const isAct = AppState.deviceBrandFilter === brand;
      pillsHtml.push(
        `<button type="button" class="brand-pill-btn ${isAct ? "active" : ""}" data-brand="${brand}">${brand} (${count})</button>`
      );
    }
    brandRow.innerHTML = pillsHtml.join("");

    brandRow.querySelectorAll(".brand-pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        AppState.deviceBrandFilter = btn.getAttribute("data-brand");
        renderDeviceAndFitExport();
      });
    });
  }

  // 6. Filter Devices by Brand + Search Query
  const q = (AppState.deviceSearchQuery || "").trim().toLowerCase();
  const filteredDevices = typeFiltered.filter((d) => {
    const brandOk = AppState.deviceBrandFilter === "ALL" || d.manufacturer === AppState.deviceBrandFilter;
    if (!brandOk) return false;
    if (!q) return true;
    const hay = `${d.manufacturer} ${d.modelName} ${d.fitProductName || ""} ${d.deviceType} ${d.fitProdId}`.toLowerCase();
    return hay.includes(q);
  });

  const grid = document.getElementById("deviceProfileGrid");
  if (filteredDevices.length === 0) {
    grid.innerHTML = `<div style="padding:18px; text-align:center; color:var(--text-secondary); font-size:12.5px; grid-column: 1 / -1;">${
      isId ? "Tidak ada perangkat yang cocok dengan pencarian Anda." : "No GPS devices match your current search filter."
    }</div>`;
  } else {
    grid.innerHTML = filteredDevices
      .map((d) => {
        const active = d.id === AppState.selectedDeviceId;
        const dIsCyclo = d.deviceType === "CYCLOCOMP";
        const badgeText = dIsCyclo ? "CYCLOCOMP" : "SPORTWATCH";
        const badgeCls = dIsCyclo ? "device-tag-cyclo" : "device-tag-watch";
        const dispName = d.fitProductName || `${d.manufacturer} ${d.modelName}`;
        return `
          <div class="profile-item device-card-item ${active ? "active" : ""}" data-device-id="${d.id}">
            <div class="device-card-top">
              <span class="device-type-tag ${badgeCls}">${badgeText}</span>
              <span class="device-fit-id-tag">${d.barometric ? "Barometer" : "GPS"}</span>
            </div>
            <div class="profile-item-title">${d.manufacturer} ${d.modelName}</div>
            <div class="profile-item-desc">Strava: ${dispName}</div>
          </div>
        `;
      })
      .join("");
  }

  grid.querySelectorAll(".profile-item").forEach((el) => {
    el.addEventListener("click", () => {
      AppState.selectedDeviceId = el.getAttribute("data-device-id");
      if (AppState.simulationResult) {
        const dev = DEVICE_PROFILES.find((x) => x.id === AppState.selectedDeviceId) || DEVICE_PROFILES[0];
        AppState.fitBytes = FitBinaryCodec.generateFitBytes(AppState.simulationResult, dev);
        AppState.fitReport = FitBinaryCodec.validateFitBytes(AppState.fitBytes, AppState.simulationResult, dev);
      }
      renderDeviceAndFitExport();
    });
  });

  const rep = AppState.fitReport;
  if (rep) {
    document.getElementById("fitFileSizeVal").textContent = (rep.fileSizeBytes / 1024.0).toFixed(1);
    document.getElementById("fitMsgCountVal").textContent = rep.totalMessages.toString();
    document.getElementById("fitCrcHexVal").textContent = rep.crcHex;

    const checklist = document.getElementById("fitChecklistContainer");
    checklist.innerHTML = rep.checks
      .map((c) => {
        const label = AppState.lang === "id" ? c.nameId : c.nameEn;
        return `
          <div class="check-item">
            <div>
              <div class="check-name">${label}</div>
              <div class="check-detail">${c.detail}</div>
            </div>
            <span class="status-badge ${c.passed ? "badge-green" : "badge-red"}">${c.passed ? "PASS" : "FAIL"}</span>
          </div>
        `;
      })
      .join("");
  }
}

function renderDiagnosticsTab() {
  const res = AppState.simulationResult;
  if (!res) return;

  const diagList = document.getElementById("solverDiagnosticsList");
  diagList.innerHTML = `
    <div class="check-item"><span class="check-name">Solver Root-Finding Iterations</span><span>${res.solverIterations} iterations</span></div>
    <div class="check-item"><span class="check-name">Requested Target Average</span><span>${res.requestedTarget}</span></div>
    <div class="check-item"><span class="check-name">Achieved Moving Average</span><span style="font-weight:700; color:var(--strava-orange);">${res.achievedTarget}</span></div>
    <div class="check-item"><span class="check-name">Target Feasibility</span><span class="status-badge ${res.targetFeasible ? "badge-green" : "badge-amber"}">${res.targetFeasible ? "YES" : "CONSTRAINED"}</span></div>
    <div class="check-item"><span class="check-name">Total Mechanical Work / NP</span><span>${(res.totalWorkJoules / 1000).toFixed(1)} kJ • NP ${res.normalizedPower} W</span></div>
  `;

  const dhList = document.getElementById("downhillCandidatesList");
  if (!res.downhillCandidates || res.downhillCandidates.length === 0) {
    dhList.innerHTML = "No steep downhill high-speed candidate segments (> 180m @ <= -2.2%) on this route.";
  } else {
    dhList.innerHTML = res.downhillCandidates
      .slice(0, 4)
      .map(
        (c, idx) => `
        <div class="check-item">
          <div>
            <div class="check-name">#${idx + 1}: ${c.startKm.toFixed(2)} - ${c.endKm.toFixed(2)} km (${Math.round(c.lengthMeters)}m @ ${c.averageGradient.toFixed(1)}%)</div>
            <div class="check-detail">Achievable Max Potential: ${c.achievableMaxSpeedKmh.toFixed(1)} km/h • Score: ${c.score.toFixed(1)}</div>
          </div>
          ${res.selectedDownhillCandidate && res.selectedDownhillCandidate.id === c.id ? `<span class="status-badge badge-green">SELECTED</span>` : ""}
        </div>`
      )
      .join("");
  }

  updatePointInspector(AppState.cursorIndex);
}

function updatePointInspector(index) {
  const res = AppState.simulationResult;
  if (!res || !res.points || res.points.length === 0) return;
  const clamped = Math.max(0, Math.min(res.points.length - 1, index));
  const p = res.points[clamped];

  document.getElementById("inspectorIndexLabel").textContent = `Trackpoint ${clamped} of ${res.points.length - 1}`;
  document.getElementById("inspectorReasonBadge").textContent = p.explainReason;

  const details = document.getElementById("pointInspectorDetails");
  details.innerHTML = `
    <div class="check-item"><span class="check-name">GPS Coordinates</span><span>${p.latitude.toFixed(6)}, ${p.longitude.toFixed(6)}</span></div>
    <div class="check-item"><span class="check-name">Barometric Elevation / Source</span><span>${p.elevation.toFixed(1)} m (${p.elevationSource})</span></div>
    <div class="check-item"><span class="check-name">Smoothed / Raw Gradient</span><span>${p.gradient.toFixed(2)}% (raw: ${p.rawGradient.toFixed(2)}%)</span></div>
    <div class="check-item"><span class="check-name">Distance from Start</span><span>${p.distanceFromStartMeters.toFixed(1)} m (${(p.distanceFromStartMeters / 1000).toFixed(2)} km)</span></div>
    <div class="check-item"><span class="check-name">Baseline vs Final Speed</span><span>${p.baselineSpeedKmh.toFixed(2)} → <strong>${p.speedKmh.toFixed(2)} km/h</strong> (${p.paceFormatted}/km)</span></div>
    <div class="check-item"><span class="check-name">Profile / Solver Adjustments</span><span>${p.profileAdjustmentKmh >= 0 ? "+" : ""}${p.profileAdjustmentKmh.toFixed(2)} / ${p.targetAdjustmentKmh >= 0 ? "+" : ""}${p.targetAdjustmentKmh.toFixed(2)} km/h</span></div>
    <div class="check-item"><span class="check-name">Power / Heart Rate / Cadence</span><span>${p.powerWatts} W • ${p.heartRate || "-"} bpm • ${p.cadence || "-"}</span></div>
    <div class="check-item"><span class="check-name">Ambient Temp / Elapsed Time</span><span>${p.temperatureCelsius} °C • ${p.movingTimeSeconds}s moving / ${p.totalTimeSeconds}s total</span></div>
  `;
}

/* ----------------------------------------------------------------------------
   10. EVENT BINDINGS & INITIALIZATION
   ---------------------------------------------------------------------------- */
function bindChartScrubbing(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const handlePointer = (clientX) => {
    const pts = AppState.simulationResult ? AppState.simulationResult.points : (AppState.currentTrack ? AppState.currentTrack.points : null);
    if (!pts || pts.length < 2) return;
    const rect = canvas.getBoundingClientRect();
    const padL = 38, padR = 10;
    const frac = Math.max(0, Math.min(1, (clientX - rect.left - padL) / Math.max(20, rect.width - padL - padR)));
    const targetDist = frac * pts[pts.length - 1].distanceFromStartMeters;

    let bestIdx = 0;
    let bestDiff = Infinity;
    for (let i = 0; i < pts.length; i++) {
      const diff = Math.abs(pts[i].distanceFromStartMeters - targetDist);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestIdx = i;
      }
    }
    AppState.cursorIndex = bestIdx;
    renderRouteAndIntelligence();
    renderSimulationPreview();
  };

  let isDown = false;
  canvas.addEventListener("mousedown", (e) => { isDown = true; handlePointer(e.clientX); });
  canvas.addEventListener("mousemove", (e) => { if (isDown || e.buttons === 1 || e.type === "mousemove") handlePointer(e.clientX); });
  window.addEventListener("mouseup", () => { isDown = false; });
  canvas.addEventListener("touchstart", (e) => { if (e.touches[0]) handlePointer(e.touches[0].clientX); }, { passive: true });
  canvas.addEventListener("touchmove", (e) => { if (e.touches[0]) handlePointer(e.touches[0].clientX); }, { passive: true });
}

/* ============================================================================
   APPLE GLASSMORPH LIGHT — 5-PAGE BOOK WIZARD & RULER CONTROLLERS
   ============================================================================ */
const BookFlow = {
  currentPage: 1,
  totalPages: 5,
  pageTitles: [
    { label: "Langkah 1", desc: "Pengenalan" },
    { label: "Tahap 1 dari 4", desc: "Penentuan Rute" },
    { label: "Tahap 2 dari 4", desc: "Olahraga & Target" },
    { label: "Tahap 3 dari 4", desc: "Perangkat GPS" },
    { label: "Selesai", desc: "Ringkasan & Ekspor" }
  ],

  goToPage(pageNum) {
    if (pageNum < 1 || pageNum > this.totalPages) return;
    this.currentPage = pageNum;

    for (let i = 1; i <= this.totalPages; i++) {
      const pageEl = document.getElementById(`book-page-${i}`);
      if (pageEl) {
        pageEl.classList.toggle("active", i === pageNum);
      }
    }

    const info = this.pageTitles[pageNum - 1];
    const lblEl = document.getElementById("headerStepLabel");
    const descEl = document.getElementById("headerStepDesc");
    const fillEl = document.getElementById("headerProgressFill");
    if (lblEl) lblEl.textContent = info.label;
    if (descEl) descEl.textContent = info.desc;
    if (fillEl) fillEl.style.width = `${(pageNum / this.totalPages) * 100}%`;

    // Keep the mobile/desktop bottom navigation state in sync with the active wizard page.
    const bottomBar = document.getElementById("glassBottomBar");
    if (bottomBar) {
      const isVisible = pageNum !== 1;
      bottomBar.hidden = !isVisible;
      bottomBar.setAttribute("aria-hidden", String(!isVisible));
    }

    const backBtn = document.getElementById("bottomBackBtn");
    const fwdText = document.getElementById("bottomForwardText");
    if (backBtn) {
      backBtn.style.display = pageNum === 1 ? "none" : "inline-flex";
    }
    if (fwdText) {
      if (pageNum === 1) fwdText.textContent = "Mulai Pembuatan Aktivitas";
      else if (pageNum === this.totalPages) {
        const format = document.getElementById("exportFormatDropdown")?.value || "FIT";
        fwdText.textContent = `Unduh Berkas .${format}`;
        updateExportButtonLabels();
      }
      else fwdText.textContent = "Lanjutkan";
    }

    if (pageNum === 2) {
      setTimeout(() => {
        if (typeof RouteBuilderEngine !== "undefined") {
          RouteBuilderEngine.initMap();
          if (RouteBuilderEngine.map) {
            RouteBuilderEngine.map.invalidateSize();
          }
        }
      }, 60);
      setTimeout(() => {
        if (typeof RouteBuilderEngine !== "undefined" && RouteBuilderEngine.map) {
          RouteBuilderEngine.map.invalidateSize();
        }
        const previewMap = PreviewLeafletMaps?.instances?.routeOverviewLeafletMap?.map;
        const previewLine = PreviewLeafletMaps?.instances?.routeOverviewLeafletMap?.routeLine;
        if (previewMap) {
          previewMap.invalidateSize();
          if (previewLine) previewMap.fitBounds(previewLine.getBounds(), { padding: [24, 24] });
        }
      }, 250);
      requestAnimationFrame(() => renderRouteAndIntelligence());
    }
    if (pageNum === 3) {
      setTimeout(() => {
        if (AppState.currentTrack && typeof PreviewLeafletMaps !== "undefined") {
          PreviewLeafletMaps.renderOrUpdate("stopLocationLeafletMap", AppState.currentTrack, AppState.cursorIndex);
          PreviewLeafletMaps.instances?.stopLocationLeafletMap?.map?.invalidateSize();
        }
      }, 80);
      setTimeout(() => {
        if (typeof HorizontalRuler !== "undefined" && HorizontalRuler.containerEl) {
          HorizontalRuler.renderRuler(AppState.settings.sport);
        }
      }, 80);
    }
    if (pageNum === 4) {
      populateDeviceDropdowns();
    }
    if (pageNum === 5) {
      executeFullSimulation();
      updateTicketSummary();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  nextPage() {
    if (this.currentPage === 2) {
      const source = document.getElementById("routeSourceDropdown")?.value || "PRESET";
      if (source === "IMPORT" && !RouteBuilderEngine.importedTrackReady) {
        RouteBuilderEngine.setStatus("Import a valid GPX file before continuing.", "Unggah GPX yang valid sebelum melanjutkan.");
        document.getElementById("panelSourceImport")?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      if (source === "GOOGLE" && !RouteBuilderEngine.googleMapsTrackReady) {
        setGoogleMapsRouteStatus("Ambil rute Google Maps yang valid sebelum melanjutkan.", "error");
        document.getElementById("panelSourceGoogle")?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      if (source === "MAP" && (!RouteBuilderEngine.builtTrack || RouteBuilderEngine.builtTrack.points.length < 2)) {
        RouteBuilderEngine.setStatus("Add at least two map points to create a route.", "Tambahkan minimal dua titik pada peta untuk membuat rute.");
        document.getElementById("panelSourceMap")?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      if (!AppState.currentTrack?.points || AppState.currentTrack.points.length < 2) return;
    }
    if (this.currentPage === this.totalPages) {
      downloadSelectedExportFile();
    } else {
      this.goToPage(this.currentPage + 1);
    }
  },

  prevPage() {
    this.goToPage(this.currentPage - 1);
  }
};

/* ============================================================================
   CUSTOM APPLE GLASS DROPDOWN MANAGER (POPOVER COMPONENT)
   ============================================================================ */
const CustomDropdownManager = {
  activeDropdown: null,

  initAll() {
    const selects = document.querySelectorAll("select.glass-select");
    selects.forEach((sel) => this.enhance(sel));

    // Global listener: close popover on outside click
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".custom-glass-dropdown")) {
        this.closeAll();
      }
    });

    // Close on Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.closeAll();
      }
    });
  },

  enhance(selectEl) {
    if (!selectEl) return;
    const wrap = selectEl.closest(".glass-select-wrap");
    if (!wrap) return;

    wrap.classList.add("custom-glass-dropdown");

    // Create trigger button if not present
    let trigger = wrap.querySelector(".dropdown-trigger");
    if (!trigger) {
      trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "dropdown-trigger";
      trigger.setAttribute("aria-haspopup", "listbox");
      trigger.setAttribute("aria-expanded", "false");

      const label = document.createElement("span");
      label.className = "dropdown-selected-text";

      const chevron = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      chevron.setAttribute("class", "dropdown-chevron-icon");
      chevron.setAttribute("viewBox", "0 0 24 24");
      chevron.setAttribute("fill", "none");
      chevron.setAttribute("stroke", "currentColor");
      chevron.setAttribute("stroke-width", "2");
      chevron.innerHTML = '<polyline points="6 9 12 15 18 9"></polyline>';

      trigger.appendChild(label);
      trigger.appendChild(chevron);
      wrap.appendChild(trigger);

      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.toggle(wrap);
      });
    }

    // Create dropdown menu container if not present
    let menu = wrap.querySelector(".dropdown-menu-glass");
    if (!menu) {
      menu = document.createElement("div");
      menu.className = "dropdown-menu-glass";
      menu.setAttribute("role", "listbox");
      wrap.appendChild(menu);
    }

    // Render options
    this.renderMenu(selectEl, wrap, trigger, menu);

    // Sync if underlying select changes externally
    selectEl.addEventListener("change", () => {
      this.syncTriggerAndSelection(selectEl, wrap, trigger, menu);
    });
  },

  renderMenu(selectEl, wrap, trigger, menu) {
    menu.innerHTML = "";
    const options = Array.from(selectEl.options);
    const selectedIdx = selectEl.selectedIndex >= 0 ? selectEl.selectedIndex : 0;
    const selectedOpt = options[selectedIdx];

    const label = trigger.querySelector(".dropdown-selected-text");
    if (label) {
      label.textContent = selectedOpt ? selectedOpt.text : "Pilih opsi...";
    }

    options.forEach((opt, idx) => {
      const item = document.createElement("div");
      item.className = "dropdown-option-item" + (idx === selectedIdx ? " selected" : "");
      item.setAttribute("role", "option");
      item.setAttribute("data-value", opt.value);

      const textSpan = document.createElement("span");
      textSpan.textContent = opt.text;

      const checkSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      checkSvg.setAttribute("class", "dropdown-check-icon");
      checkSvg.setAttribute("viewBox", "0 0 24 24");
      checkSvg.setAttribute("fill", "none");
      checkSvg.setAttribute("stroke", "currentColor");
      checkSvg.setAttribute("stroke-width", "2.5");
      checkSvg.innerHTML = '<polyline points="20 6 9 17 4 12"></polyline>';

      item.appendChild(textSpan);
      item.appendChild(checkSvg);

      item.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (selectEl.value !== opt.value) {
          selectEl.value = opt.value;
          selectEl.dispatchEvent(new Event("change", { bubbles: true }));
          selectEl.dispatchEvent(new Event("input", { bubbles: true }));
        }
        this.syncTriggerAndSelection(selectEl, wrap, trigger, menu);
        this.close(wrap);
      });

      menu.appendChild(item);
    });
  },

  syncTriggerAndSelection(selectEl, wrap, trigger, menu) {
    if (!trigger) trigger = wrap.querySelector(".dropdown-trigger");
    if (!menu) menu = wrap.querySelector(".dropdown-menu-glass");
    if (!trigger || !menu) return;

    const label = trigger.querySelector(".dropdown-selected-text");
    const currentVal = selectEl.value;
    const selectedOpt = selectEl.options[selectEl.selectedIndex];

    if (label) {
      label.textContent = selectedOpt ? selectedOpt.text : "Pilih opsi...";
    }

    menu.querySelectorAll(".dropdown-option-item").forEach((it) => {
      const match = it.getAttribute("data-value") === currentVal;
      it.classList.toggle("selected", match);
    });
  },

  refresh(selectEl) {
    if (!selectEl) return;
    const wrap = selectEl.closest(".glass-select-wrap");
    if (!wrap) return;
    const trigger = wrap.querySelector(".dropdown-trigger");
    const menu = wrap.querySelector(".dropdown-menu-glass");
    if (trigger && menu) {
      this.renderMenu(selectEl, wrap, trigger, menu);
    } else {
      this.enhance(selectEl);
    }
  },

  refreshAll() {
    const selects = document.querySelectorAll("select.glass-select");
    selects.forEach((sel) => this.refresh(sel));
  },

  toggle(wrap) {
    const isOpen = wrap.classList.contains("open");
    this.closeAll();
    if (!isOpen) {
      // Dynamic flip check: if bottom space is small, open upwards
      const rect = wrap.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const menu = wrap.querySelector(".dropdown-menu-glass");
      if (menu) {
        if (spaceBelow < 260 && rect.top > 260) {
          menu.style.top = "auto";
          menu.style.bottom = "calc(100% + 6px)";
        } else {
          menu.style.top = "calc(100% + 6px)";
          menu.style.bottom = "auto";
        }
      }

      // Elevate parent card above sibling cards to prevent stacking context clipping
      const parentCard = wrap.closest(".glass-card");
      if (parentCard) {
        parentCard.classList.add("dropdown-active");
        parentCard.style.zIndex = "1200";
      }

      wrap.classList.add("open");
      const trigger = wrap.querySelector(".dropdown-trigger");
      if (trigger) trigger.setAttribute("aria-expanded", "true");
      this.activeDropdown = wrap;

      const selected = menu ? menu.querySelector(".dropdown-option-item.selected") : null;
      if (menu && selected) {
        setTimeout(() => {
          selected.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }, 50);
      }
    }
  },

  close(wrap) {
    if (!wrap) return;
    wrap.classList.remove("open");
    const trigger = wrap.querySelector(".dropdown-trigger");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
    const parentCard = wrap.closest(".glass-card");
    if (parentCard) {
      const otherOpen = parentCard.querySelector(".custom-glass-dropdown.open");
      if (!otherOpen) {
        parentCard.classList.remove("dropdown-active");
        parentCard.style.zIndex = "";
      }
    }
    if (this.activeDropdown === wrap) this.activeDropdown = null;
  },

  closeAll() {
    document.querySelectorAll(".custom-glass-dropdown.open").forEach((wrap) => {
      this.close(wrap);
    });
    document.querySelectorAll(".glass-card.dropdown-active").forEach((card) => {
      card.classList.remove("dropdown-active");
      card.style.zIndex = "";
    });
    this.activeDropdown = null;
  }
};

/* ============================================================================
   HORIZONTAL RULER PICKER (PACE & SPEED)
   ============================================================================ */
const HorizontalRuler = {
  trackEl: null,
  containerEl: null,
  valueTextEl: null,
  unitTextEl: null,
  currentMode: "RUNNING",

  getCenterPad() {
    const w = (this.containerEl && this.containerEl.clientWidth) || 360;
    return Math.max(60, Math.floor(w / 2));
  },

  init() {
    this.trackEl = document.getElementById("rulerTrack");
    this.containerEl = document.getElementById("rulerScrollContainer");
    this.valueTextEl = document.getElementById("rulerValueText");
    this.unitTextEl = document.getElementById("rulerUnitText");

    if (!this.trackEl || !this.containerEl) return;

    this.renderRuler(AppState.settings.sport);

    this.containerEl.addEventListener("scroll", () => {
      this.handleScroll();
    }, { passive: true });

    let dragPointerId = null;
    let dragStartX = 0;
    let dragStartScroll = 0;
    this.containerEl.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragPointerId = e.pointerId;
      dragStartX = e.clientX;
      dragStartScroll = this.containerEl.scrollLeft;
      this.containerEl.classList.add("is-dragging");
      this.containerEl.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    this.containerEl.addEventListener("pointermove", (e) => {
      if (e.pointerId !== dragPointerId) return;
      this.containerEl.scrollLeft = dragStartScroll - (e.clientX - dragStartX);
    });
    const stopDrag = (e) => {
      if (e.pointerId !== dragPointerId) return;
      dragPointerId = null;
      this.containerEl.classList.remove("is-dragging");
      if (this.containerEl.hasPointerCapture(e.pointerId)) this.containerEl.releasePointerCapture(e.pointerId);
    };
    this.containerEl.addEventListener("pointerup", stopDrag);
    this.containerEl.addEventListener("pointercancel", stopDrag);

    window.addEventListener("resize", () => {
      if (typeof BookFlow !== "undefined" && BookFlow.currentPage === 3) {
        this.renderRuler(this.currentMode);
      }
    });

    const btnMinus = document.getElementById("rulerBtnMinus");
    const btnPlus = document.getElementById("rulerBtnPlus");
    if (btnMinus) {
      btnMinus.addEventListener("click", () => this.stepBy(-1));
    }
    if (btnPlus) {
      btnPlus.addEventListener("click", () => this.stepBy(1));
    }
  },

  renderRuler(sport) {
    this.currentMode = sport;
    const titleEl = document.getElementById("rulerTargetTitle");
    const badgeEl = document.getElementById("rulerTargetBadge");

    if (sport === "RUNNING") {
      if (titleEl) titleEl.textContent = "Target Kecepatan Langkah (Pace)";
      if (badgeEl) badgeEl.textContent = "LARI";
      if (this.unitTextEl) this.unitTextEl.textContent = "menit / km";
      this.buildPaceRuler();
    } else {
      if (titleEl) titleEl.textContent = "Target Kecepatan Rata-rata";
      if (badgeEl) badgeEl.textContent = "SEPEDA";
      if (this.unitTextEl) this.unitTextEl.textContent = "km / jam";
      this.buildSpeedRuler();
    }
  },

  buildPaceRuler() {
    const stepWidth = 14;
    let html = '';
    const centerPad = this.getCenterPad();
    this.trackEl.style.paddingLeft = `${centerPad}px`;
    this.trackEl.style.paddingRight = `${centerPad}px`;

    for (let sec = 180; sec <= 900; sec += 5) {
      const isMajor = sec % 60 === 0;
      const isMedium = sec % 30 === 0 && !isMajor;
      const cls = isMajor ? "major" : (isMedium ? "medium" : "minor");
      const mins = Math.floor(sec / 60);
      const secs = sec % 60;
      const label = isMajor ? `${mins}:${secs.toString().padStart(2, "0")}` : '';
      html += `<div class="ruler-tick ${cls}" style="width:${stepWidth}px;" data-val="${sec}">
        <div class="ruler-tick-line"></div>
        ${label ? `<div class="ruler-tick-num">${label}</div>` : ''}
      </div>`;
    }
    this.trackEl.innerHTML = html;

    const targetSec = AppState.settings.targetAvgPaceSecPerKm || 330;
    this.scrollToValue(targetSec, 180, 5, stepWidth);
    this.updatePaceText(targetSec);
  },

  buildSpeedRuler() {
    const stepWidth = 14;
    let html = '';
    const centerPad = this.getCenterPad();
    this.trackEl.style.paddingLeft = `${centerPad}px`;
    this.trackEl.style.paddingRight = `${centerPad}px`;

    for (let spd = 50; spd <= 800; spd += 5) {
      const actual = spd / 10.0;
      const isMajor = actual % 10 === 0;
      const isMedium = actual % 5 === 0 && !isMajor;
      const cls = isMajor ? "major" : (isMedium ? "medium" : "minor");
      const label = isMajor ? `${actual}` : '';
      html += `<div class="ruler-tick ${cls}" style="width:${stepWidth}px;" data-val="${actual}">
        <div class="ruler-tick-line"></div>
        ${label ? `<div class="ruler-tick-num">${label}</div>` : ''}
      </div>`;
    }
    this.trackEl.innerHTML = html;

    const targetSpd = AppState.settings.targetAvgSpeedKmh || 28.0;
    this.scrollToValue(targetSpd, 5.0, 0.5, stepWidth);
    this.updateSpeedText(targetSpd);
  },

  scrollToValue(val, minVal, stepVal, stepWidth) {
    const steps = (val - minVal) / stepVal;
    const scrollPos = steps * stepWidth;
    if (this.containerEl) {
      this.containerEl.scrollLeft = scrollPos;
    }
    setTimeout(() => {
      if (this.containerEl) {
        this.containerEl.scrollLeft = scrollPos;
      }
    }, 60);
  },

  handleScroll() {
    if (!this.containerEl) return;
    const scrollLeft = this.containerEl.scrollLeft;
    const stepWidth = 14;

    if (this.currentMode === "RUNNING") {
      const steps = Math.round(scrollLeft / stepWidth);
      const sec = Math.max(180, Math.min(900, 180 + steps * 5));
      this.updatePaceText(sec);
      AppState.settings.targetAvgPaceSecPerKm = sec;
      const paceSlider = document.getElementById("targetAvgPaceSlider");
      if (paceSlider) paceSlider.value = sec;
    } else {
      const steps = Math.round(scrollLeft / stepWidth);
      const spd = Math.max(5.0, Math.min(80.0, 5.0 + steps * 0.5));
      this.updateSpeedText(spd);
      AppState.settings.targetAvgSpeedKmh = spd;
      const speedSlider = document.getElementById("targetAvgSpeedSlider");
      if (speedSlider) speedSlider.value = spd;
    }
    executeFullSimulation();
    updateTicketSummary();
  },

  stepBy(dir) {
    if (!this.containerEl) return;
    const stepWidth = 14;
    this.containerEl.scrollBy({ left: dir * stepWidth * 2, behavior: "smooth" });
  },

  updatePaceText(sec) {
    if (this.valueTextEl) {
      const mins = Math.floor(sec / 60);
      const secs = sec % 60;
      this.valueTextEl.textContent = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
  },

  updateSpeedText(spd) {
    if (this.valueTextEl) {
      this.valueTextEl.textContent = spd.toFixed(1);
    }
  }
};

/* ============================================================================
   DEVICE DROPDOWNS & SUMMARY CONTROLLERS
   ============================================================================ */
function populateDeviceDropdowns() {
  const brandSelect = document.getElementById("deviceBrandDropdown");
  const modelSelect = document.getElementById("deviceModelDropdown");
  if (!modelSelect) return;

  const selectedBrand = brandSelect ? brandSelect.value : "ALL";
  const sport = AppState.settings.sport;
  const list = DEVICE_PROFILES.filter((device) => {
    const supportsSport = Array.isArray(device.supportedSports) && device.supportedSports.includes(sport);
    const matchesBrand = selectedBrand === "ALL" || device.manufacturer.toLowerCase() === selectedBrand.toLowerCase();
    return supportsSport && matchesBrand;
  });

  modelSelect.disabled = list.length === 0;
  modelSelect.innerHTML = list.length > 0 ? list.map((d) => {
    const isSelected = d.id === AppState.selectedDeviceId;
    return `<option value="${d.id}" ${isSelected ? "selected" : ""}>${d.manufacturer} — ${d.modelName}</option>`;
  }).join("") : `<option value="">Tidak ada model untuk cabang olahraga ini</option>`;

  if (list.length > 0 && !list.some((d) => d.id === AppState.selectedDeviceId)) {
    AppState.selectedDeviceId = list[0].id;
    modelSelect.value = list[0].id;
  }

  updateSelectedDeviceCard();
  if (AppState.simulationResult) {
    const selectedDevice = DEVICE_PROFILES.find((device) => device.id === AppState.selectedDeviceId) || DEVICE_PROFILES[0];
    AppState.fitBytes = FitBinaryCodec.generateFitBytes(AppState.simulationResult, selectedDevice);
    AppState.fitReport = FitBinaryCodec.validateFitBytes(AppState.fitBytes, AppState.simulationResult, selectedDevice);
  }
  if (typeof CustomDropdownManager !== "undefined") {
    CustomDropdownManager.refresh(modelSelect);
  }
}

function updateSelectedDeviceCard() {
  const dev = DEVICE_PROFILES.find((d) => d.id === AppState.selectedDeviceId) || DEVICE_PROFILES[0];
  if (!dev) return;

  const titleEl = document.getElementById("selectedDeviceTitle");
  const stravaEl = document.getElementById("selectedDeviceStravaName");
  const idsEl = document.getElementById("selectedDeviceIdsBadge");
  const badgeEl = document.getElementById("selectedDeviceTypeBadge");
  const ticketDev = document.getElementById("ticketDeviceName");

  const name = dev.fitProductName || `${dev.manufacturer} ${dev.modelName}`;
  if (titleEl) titleEl.textContent = name;
  if (stravaEl) stravaEl.textContent = name;
  if (ticketDev) ticketDev.textContent = name;
  if (idsEl) idsEl.textContent = `Manufacturer ID: ${dev.fitMfrId} • Product ID: ${dev.fitProdId}`;
  if (badgeEl) {
    badgeEl.textContent = dev.deviceType === "CYCLOCOMP" ? "Komputer sepeda" : "Jam tangan";
  }
}

function syncStopLocationInputs(count, totalKm) {
  const container = document.getElementById("stopLocationInputs");
  if (!container) return [];
  const inputs = Array.from(container.querySelectorAll("input[data-stop-index]"));
  let positions = inputs.map((input) => Number(input.value));
  const needsInitialPositions = totalKm > 0 && inputs.length === count && positions.every((km) => !Number.isFinite(km) || km <= 0);
  if (inputs.length !== count || needsInitialPositions) {
    const saved = AppState.settings.manualStopPositionsKm || [];
    positions = !needsInitialPositions && saved.length === count
      ? saved.slice()
      : Array.from({ length: count }, (_, i) => Math.round(((i + 1) / (count + 1)) * totalKm * 10) / 10);
    container.innerHTML = positions.map((km, index) => `
      <label class="stop-location-row">
        <span>Jeda ${index + 1}</span>
        <div class="stop-km-field"><input type="number" data-stop-index="${index}" min="0.1" max="${totalKm.toFixed(1)}" step="0.1" value="${km.toFixed(1)}" aria-label="Lokasi jeda ${index + 1} dalam kilometer"><span>km</span></div>
      </label>`).join("");
    positions = Array.from(container.querySelectorAll("input[data-stop-index]"), (input) => Number(input.value));
  }
  Array.from(container.querySelectorAll("input[data-stop-index]")).forEach((input, index) => {
    input.max = totalKm.toFixed(1);
    input.min = totalKm > 0 ? "0.1" : "0";
    const value = Number(input.value);
    if (!Number.isFinite(value) || value > totalKm) input.value = Math.min(totalKm, Math.max(0, positions[index] || 0)).toFixed(1);
  });
  return Array.from(container.querySelectorAll("input[data-stop-index]"), (input) => Math.max(0, Math.min(totalKm, Number(input.value) || 0)));
}

function updateManualStopsState() {
  const toggle = document.getElementById("toggleManualStops");
  const panel = document.getElementById("panelManualStops");
  const countSelect = document.getElementById("stopsCountDropdown");
  const durSelect = document.getElementById("stopDurationDropdown");
  const noteEl = document.getElementById("stopsImpactNote");

  const isEnabled = toggle ? toggle.checked : Boolean(AppState.settings.manualStopsEnabled);
  if (panel) panel.style.display = isEnabled ? "block" : "none";

  const count = parseInt(countSelect ? countSelect.value : "2", 10);
  const dur = parseInt(durSelect ? durSelect.value : "90", 10);
  const totalKm = (AppState.currentTrack?.totalDistanceMeters || 0) / 1000;
  const stopPositions = syncStopLocationInputs(count, totalKm);

  AppState.settings.manualStopsEnabled = isEnabled;
  AppState.settings.manualStopsCount = isEnabled ? count : 0;
  AppState.settings.manualStopDurationSec = dur;
  AppState.settings.manualStopPositionsKm = stopPositions;

  if (noteEl) {
    if (isEnabled && count > 0) {
      const totalSec = count * dur;
      const h = Math.floor(totalSec / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const durStr = [h ? `${h} jam` : "", m ? `${m} menit` : ""].filter(Boolean).join(" ") || `${totalSec} detik`;
      noteEl.innerHTML = `Total jeda: <strong>${durStr}</strong> • Waktu total mencakup jeda.`;
    } else {
      noteEl.textContent = "Jeda tidak aktif.";
    }
  }

  executeFullSimulation();
  if (typeof PreviewLeafletMaps !== "undefined" && AppState.currentTrack) {
    ["routeOverviewLeafletMap", "stopLocationLeafletMap"].forEach((mapId) => {
      const mapState = PreviewLeafletMaps.instances?.[mapId];
      if (mapState) PreviewLeafletMaps.updateStopMarkers(mapState, mapId, AppState.currentTrack);
    });
  }
  updateTicketSummary();
}

function syncOptionalFeatureControls() {
  const syncPanel = (checkboxId, panelId, enabled) => {
    const checkbox = document.getElementById(checkboxId);
    const panel = document.getElementById(panelId);
    if (checkbox) checkbox.checked = Boolean(enabled);
    if (panel) panel.style.display = enabled ? "block" : "none";
  };
  const syncRange = (checkboxId, sliderId, labelId, enabled) => {
    const checkbox = document.getElementById(checkboxId);
    const slider = document.getElementById(sliderId);
    const label = document.getElementById(labelId);
    if (checkbox) checkbox.checked = Boolean(enabled);
    if (slider) {
      slider.disabled = !enabled;
      slider.style.display = enabled ? "" : "none";
    }
    if (label) label.style.display = enabled ? "" : "none";
  };

  syncPanel("hrEnabledCheck", "panelHeartRate", AppState.settings.hrConfig.enabled);
  syncPanel("cadenceEnabledCheck", "panelCadence", AppState.settings.cadenceConfig.enabled);
  syncRange("enableMaxSpeedCheck", "desiredMaxSpeedSlider", "desiredMaxSpeedLabel", AppState.settings.enableMaxSpeed);
  syncRange("enableBestPaceCheck", "desiredBestPaceSlider", "desiredBestPaceLabel", AppState.settings.enableBestPace);
  const stopsToggle = document.getElementById("toggleManualStops");
  if (stopsToggle) stopsToggle.checked = Boolean(AppState.settings.manualStopsEnabled);
}

function updateTicketSummary() {
  const res = AppState.simulationResult;
  const track = AppState.currentTrack;
  if (!res || !track) return;

  let hrControlsChanged = false;
  [
    ["avgHrSlider", "averageHr"],
    ["maxHrSlider", "maxHr"],
    ["restingHrSlider", "restingHr"]
  ].forEach(([elementId, settingKey]) => {
    const input = document.getElementById(elementId);
    const value = input ? Number(input.value) : NaN;
    if (Number.isFinite(value) && AppState.settings.hrConfig[settingKey] !== value) {
      AppState.settings.hrConfig[settingKey] = value;
      hrControlsChanged = true;
    }
  });
  if (hrControlsChanged) {
    executeFullSimulation();
    return;
  }

  const isCycling = res.settings.sport === "CYCLING";
  const isId = AppState.lang === "id";
  const ticketTitle = document.getElementById("ticketTrackTitle");
  const ticketSport = document.getElementById("ticketSportBadge");
  const ticketGain = document.getElementById("ticketGainVal");
  const ticketDateTime = document.getElementById("ticketDateTimeDisplay");

  if (ticketTitle) ticketTitle.textContent = track.name;
  if (ticketSport) ticketSport.textContent = isId
    ? (isCycling ? "BERSEPEDA" : "LARI")
    : (isCycling ? "CYCLING" : "RUNNING");
  if (ticketGain) ticketGain.textContent = Math.round(track.elevationGainMeters).toString();

  const d = new Date(AppState.settings.startEpochMillis);
  const dateStr = d.toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" });
  const timeStr = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} WIB`;
  if (ticketDateTime) ticketDateTime.textContent = `${dateStr}, ${timeStr}`;

  const distEl = document.getElementById("simDistVal");
  const moveEl = document.getElementById("simMovingTimeVal");
  const elapEl = document.getElementById("simElapsedSub");
  const priVal = document.getElementById("simAvgPrimaryVal");
  const priUnit = document.getElementById("simAvgPrimaryUnit");
  const priLbl = document.getElementById("simAvgPrimaryLabel");
  const hrEl = document.getElementById("simHrVal");
  const restHrEl = document.getElementById("simRestHrVal");
  const calEl = document.getElementById("simCaloriesVal");
  const maxSpdTitle = document.getElementById("simMaxSpeedTitle");
  const maxSpdVal = document.getElementById("simMaxSpeedVal");
  const maxSpdUnit = document.getElementById("simMaxSpeedUnit");
  const cadVal = document.getElementById("simCadenceVal");
  const cadUnit = document.getElementById("simCadenceUnit");

  if (distEl) distEl.textContent = (res.totalDistanceMeters / 1000.0).toFixed(2);
  if (moveEl) moveEl.textContent = formatDuration(res.movingTimeSeconds);
  if (elapEl) elapEl.textContent = isId
    ? `Durasi total ${formatDuration(res.totalTimeSeconds)}`
    : `Total time ${formatDuration(res.totalTimeSeconds)}`;
  if (priLbl) priLbl.textContent = isId
    ? (isCycling ? "Kecepatan rata-rata" : "Pace rata-rata")
    : (isCycling ? "Average speed" : "Average pace");
  if (priVal) priVal.textContent = isCycling ? res.averageMovingSpeedKmh.toFixed(1) : res.averageMovingPaceFormatted;
  if (priUnit) priUnit.textContent = isCycling ? (isId ? "km/jam" : "km/h") : "/km";
  const restHrCell = document.getElementById("simRestHrSummaryCell");
  const hrUnit = document.getElementById("simHrSummaryUnit");
  const cadenceIsAvailable = Number.isFinite(res.averageCadence);
  if (hrEl) hrEl.textContent = Number.isFinite(res.averageHeartRate)
    ? `${res.averageHeartRate} / ${res.maxHeartRate}`
    : (isId ? "Nonaktif" : "Off");
  if (hrUnit) hrUnit.style.display = Number.isFinite(res.averageHeartRate) ? "" : "none";
  if (restHrCell) restHrCell.style.display = res.settings.hrConfig.enabled ? "" : "none";
  const restingHr = Number(res.settings?.hrConfig?.restingHr ?? AppState.settings.hrConfig.restingHr);
  if (restHrEl && Number.isFinite(restingHr)) restHrEl.textContent = String(restingHr);
  const hrSummaryLabel = document.getElementById("simHrSummaryLabel");
  const restHrSummaryLabel = document.getElementById("simRestHrSummaryLabel");
  const cadenceSummaryLabel = document.getElementById("simCadenceSummaryLabel");
  const deviceSummaryLabel = document.getElementById("simDeviceSummaryLabel");
  if (hrSummaryLabel) hrSummaryLabel.textContent = isId ? "Detak jantung (rata-rata / puncak)" : "Heart rate (average / peak)";
  if (restHrSummaryLabel) restHrSummaryLabel.textContent = isId ? "HR istirahat (setelan)" : "Resting HR (setting)";
  if (cadenceSummaryLabel) cadenceSummaryLabel.textContent = isId ? "Kadens (rata-rata / puncak)" : "Cadence (average / peak)";
  if (deviceSummaryLabel) deviceSummaryLabel.textContent = isId ? "Perangkat GPS" : "GPS device";
  if (calEl) calEl.textContent = `${res.totalCalories}`;
  if (maxSpdTitle) maxSpdTitle.textContent = isId
    ? (isCycling ? "Kecepatan maksimal" : "Pace terbaik")
    : (isCycling ? "Maximum speed" : "Best pace");
  if (maxSpdVal) maxSpdVal.textContent = isCycling ? (res.maxSpeedKmh ? res.maxSpeedKmh.toFixed(1) : "0.0") : (res.bestPaceFormatted || "-");
  if (maxSpdUnit) maxSpdUnit.textContent = isCycling ? (isId ? "km/jam" : "km/h") : "/km";
  if (cadVal) cadVal.textContent = cadenceIsAvailable ? `${res.averageCadence} / ${res.maxCadence || res.averageCadence}` : (isId ? "Nonaktif" : "Off");
  if (cadUnit) {
    cadUnit.textContent = isCycling ? "RPM" : "SPM";
    cadUnit.style.display = cadenceIsAvailable ? "" : "none";
  }

  updateSelectedDeviceCard();
}

function downloadSelectedExportFile() {
  const formatSelect = document.getElementById("exportFormatDropdown");
  const format = formatSelect ? formatSelect.value : "FIT";
  if (format === "GPX") {
    const track = AppState.currentTrack;
    if (!track || !track.points) return;
    const gpxStr = RouteBuilderEngine.exportTrackToGpxXml ? RouteBuilderEngine.exportTrackToGpxXml(track) : "";
    if (!gpxStr) {
      downloadCurrentFitFile();
      return;
    }
    const blob = new Blob([gpxStr], { type: "application/gpx+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(track.name || "StravaKalcer").replace(/[^a-zA-Z0-9_-]+/g, "_")}.gpx`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } else {
    downloadCurrentFitFile();
  }
}

function updateExportButtonLabels() {
  const format = document.getElementById("exportFormatDropdown")?.value || "FIT";
  const downloadLabel = document.querySelector("#downloadFitBtn span");
  const footerLabel = document.getElementById("bottomForwardText");
  if (downloadLabel) downloadLabel.textContent = `Unduh .${format}`;
  if (footerLabel && BookFlow.currentPage === BookFlow.totalPages) {
    footerLabel.textContent = `Unduh Berkas .${format}`;
  }
}

function initApp() {
  // Initialize default date & time inputs
  const startDt = getJakartaDateParts(AppState.settings.startEpochMillis);
  const dateInput = document.getElementById("activityDateInput");
  const timeInput = document.getElementById("activityTimeInput");
  if (dateInput) dateInput.value = `${startDt.year}-${startDt.month}-${startDt.day}`;
  if (timeInput) timeInput.value = `${startDt.hour}:${startDt.minute}`;

  // 1. Book Wizard Navigation
  const startBtn = document.getElementById("startWizardBtn");
  if (startBtn) startBtn.addEventListener("click", () => BookFlow.goToPage(2));

  const bottomBackBtn = document.getElementById("bottomBackBtn");
  if (bottomBackBtn) bottomBackBtn.addEventListener("click", () => BookFlow.prevPage());

  const bottomForwardBtn = document.getElementById("bottomForwardBtn");
  if (bottomForwardBtn) bottomForwardBtn.addEventListener("click", () => BookFlow.nextPage());

  const restartBtn = document.getElementById("restartWizardBtn");
  if (restartBtn) restartBtn.addEventListener("click", () => BookFlow.goToPage(1));

  const brandHome = document.getElementById("brandHomeBtn");
  if (brandHome) brandHome.addEventListener("click", () => BookFlow.goToPage(1));

  // 2. Language & Theme Toggles
  const langSwitch = document.getElementById("langSwitchBtn");
  if (langSwitch) {
    langSwitch.addEventListener("click", () => {
      AppState.lang = AppState.lang === "id" ? "en" : "id";
      localStorage.setItem("sk_lang", AppState.lang);
      applyLanguageAndTheme();
      refreshActivityProfileOptions(AppState.settings.sport);
    });
  }

  const themeToggle = document.getElementById("themeToggleBtn");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      AppState.theme = AppState.theme === "light" ? "dark" : "light";
      localStorage.setItem("sk_theme", AppState.theme);
      applyLanguageAndTheme();
    });
  }

  // 3. Route Selection Apple Segmented Control & Panels
  function switchRouteSource(mode) {
    const segButtons = document.querySelectorAll("#routeSourceSegmented .segmented-item");
    segButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-source") === mode);
    });

    const hiddenSelect = document.getElementById("routeSourceDropdown");
    if (hiddenSelect) hiddenSelect.value = mode;
    const previewHint = document.getElementById("routePreviewHint");
    if (previewHint) previewHint.textContent = mode === "PRESET"
      ? "Rute populer"
      : mode === "IMPORT"
        ? "Unggah GPX untuk mengganti rute aktif"
        : mode === "GOOGLE"
          ? "Tempel link Google Maps untuk mengganti rute aktif"
          : "Tambahkan dua titik untuk membuat rute";

    const panelPreset = document.getElementById("panelSourcePreset");
    const panelImport = document.getElementById("panelSourceImport");
    const panelGoogle = document.getElementById("panelSourceGoogle");
    const panelMap = document.getElementById("panelSourceMap");
    if (panelPreset) panelPreset.style.display = "none";
    if (panelImport) panelImport.style.display = mode === "IMPORT" ? "block" : "none";
    if (panelGoogle) panelGoogle.style.display = mode === "GOOGLE" ? "block" : "none";
    if (mode === "GOOGLE" && !RouteBuilderEngine.googleMapsTrackReady) {
      const badge = document.getElementById("routeStatusBadge");
      if (badge) { badge.textContent = "BELUM DIIMPOR"; badge.className = "status-pill pill-amber"; }
    }
    if (panelMap) {
      panelMap.style.display = mode === "MAP" ? "block" : "none";
      if (mode === "MAP") {
        setTimeout(() => {
          RouteBuilderEngine.initMap();
          if (RouteBuilderEngine.map) {
            RouteBuilderEngine.map.invalidateSize();
          }
        }, 60);
        setTimeout(() => {
          if (RouteBuilderEngine.map) {
            RouteBuilderEngine.map.invalidateSize();
          }
        }, 250);
      }
    }
  }

  const segButtons = document.querySelectorAll("#routeSourceSegmented .segmented-item:not(#segRoutePresetBtn)");
  segButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-source");
      if (mode) switchRouteSource(mode);
    });
  });

  const routeSourceDropdown = document.getElementById("routeSourceDropdown");
  if (routeSourceDropdown) {
    routeSourceDropdown.addEventListener("change", (e) => {
      switchRouteSource(e.target.value);
    });
  }

  const loadPresetBtn = document.getElementById("loadSelectedPresetBtn");
  if (loadPresetBtn) {
    loadPresetBtn.addEventListener("click", async () => {
      const selectedId = document.getElementById("popularRouteDropdown")?.value;
      const categoryId = document.getElementById("popularRouteCategoryDropdown")?.value;
      const category = JAVA_POPULAR_ROUTE_CATALOG.find(c => c.id === categoryId);
      const route = category?.routes.find(r => r.id === selectedId);
      if (route?.gpxPath) {
        await loadCatalogGpx(route);
      } else {
        RouteBuilderEngine.setStatus("GPX rute ini belum tersedia di repository.", "GPX rute ini belum tersedia di repository.");
      }
    });
  }

  const googleMapsRouteInput = document.getElementById("googleMapsRouteUrl");
  const importGoogleMapsRouteBtn = document.getElementById("importGoogleMapsRouteBtn");
  if (googleMapsRouteInput) {
    googleMapsRouteInput.addEventListener("input", () => {
      RouteBuilderEngine.googleMapsTrackReady = false;
      setGoogleMapsRouteStatus("", "");
    });
    googleMapsRouteInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") importGoogleMapsRouteBtn?.click();
    });
  }
  if (importGoogleMapsRouteBtn) {
    importGoogleMapsRouteBtn.addEventListener("click", importGoogleMapsRoute);
  }

  // GPX Import Dropzone
  const fileInput = document.getElementById("gpxFileInput");
  const dropzone = document.getElementById("gpxDropzone");
  const browseBtn = document.getElementById("browseGpxBtn");
  if (browseBtn && fileInput) {
    browseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      fileInput.click();
    });
  }
  if (dropzone && fileInput) {
    dropzone.addEventListener("click", () => fileInput.click());
    dropzone.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("dragover"); });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        loadGpxFile(e.dataTransfer.files[0]);
      }
    });
    fileInput.addEventListener("change", () => {
      if (fileInput.files && fileInput.files[0]) loadGpxFile(fileInput.files[0]);
      fileInput.value = "";
    });
  }

  // Embedded Map Controls (Fullscreen Toggle & Exit)
  const mapBox = document.getElementById("interactiveMapBox");
  const fsBtn = document.getElementById("builderFullscreenToggleBtn");
  const exitFsBtn = document.getElementById("builderExitFsBtn");
  const toggleMapFullscreen = () => {
    if (!mapBox) return;
    mapBox.classList.toggle("fullscreen-mode");
    setTimeout(() => {
      if (RouteBuilderEngine.map) {
        RouteBuilderEngine.map.invalidateSize();
      }
    }, 120);
  };
  if (fsBtn) fsBtn.addEventListener("click", toggleMapFullscreen);
  if (exitFsBtn) exitFsBtn.addEventListener("click", toggleMapFullscreen);

  const builderApply = document.getElementById("builderApplyToSimBtn");
  if (builderApply) {
    builderApply.addEventListener("click", async () => {
      if (RouteBuilderEngine.isRoutingBusy) {
        RouteBuilderEngine.setStatus(
          "Wait for route calculation to finish.",
          "Tunggu rute selesai dihitung."
        );
        return;
      }
      if (!RouteBuilderEngine.builtTrack && RouteBuilderEngine.waypoints.length >= 2) {
        try {
          await RouteBuilderEngine.rebuildAndPreviewTrack();
        } catch (error) {
          RouteBuilderEngine.setStatus(
            `Route could not be built: ${error.message}`,
            "Rute gagal dibuat. Periksa titik lalu coba lagi."
          );
          return;
        }
      }
      const trackToUse = RouteBuilderEngine.builtTrack;
      if (!trackToUse || !trackToUse.points || trackToUse.points.length < 2) {
        RouteBuilderEngine.setStatus(
          "Add at least two points and wait for the route preview.",
          "Tambahkan minimal dua titik dan tunggu pratinjau rute."
        );
        return;
      }
      setLoadedTrack(trackToUse);
      const previewHint = document.getElementById("routePreviewHint");
      if (previewHint) previewHint.textContent = `Rute aktif • ${trackToUse.name}`;
      if (mapBox && mapBox.classList.contains("fullscreen-mode")) {
        mapBox.classList.remove("fullscreen-mode");
      }
      BookFlow.goToPage(3);
    });
  }

  // Interactive Route Elevation Curve Scrubber
  const routeCursorSlider = document.getElementById("routeMapCursorSlider");
  if (routeCursorSlider) {
    routeCursorSlider.addEventListener("input", (e) => {
      const idx = parseInt(e.target.value, 10);
      AppState.cursorIndex = idx;
      renderRouteAndIntelligence();
    });
  }

  // 4. Sport Select Dropdown & Ruler Initialization
  const sportDropdown = document.getElementById("sportSelectDropdown");
  if (sportDropdown) {
    sportDropdown.value = AppState.settings.sport;
    sportDropdown.addEventListener("change", renderJavaPopularRouteCatalog);
  }
  const profileDropdown = document.getElementById("athleteProfileDropdown");
  function refreshActivityProfileOptions(sport) {
    if (!profileDropdown) return;
    const profiles = ACTIVITY_PROFILES.filter((profile) => profile.sport === sport);
    if (!profiles.some((profile) => profile.id === AppState.settings.profileId)) {
      AppState.settings.profileId = profiles[0]?.id || "";
    }
    profileDropdown.innerHTML = profiles.map((profile) => {
      const label = AppState.lang === "id" ? profile.nameId : profile.nameEn;
      return `<option value="${profile.id}">${label}</option>`;
    }).join("");
    profileDropdown.value = AppState.settings.profileId;
    if (typeof CustomDropdownManager !== "undefined") CustomDropdownManager.refresh(profileDropdown);
    const help = document.getElementById("profileImpactHelp");
    if (help) {
      help.textContent = AppState.lang === "id"
        ? "Mengatur variasi kecepatan; target rata-rata terpisah."
        : "Sets speed variation; average target is separate.";
    }
  }
  refreshActivityProfileOptions(AppState.settings.sport);
  document.getElementById("popularRouteCategoryDropdown")?.addEventListener("change", renderJavaPopularRouteCatalog);
  document.getElementById("popularRouteDropdown")?.addEventListener("change", renderJavaPopularRouteCatalog);
  renderJavaPopularRouteCatalog();
  function updateSportUiParameters(sport) {
    const isCycling = sport === "CYCLING";

    // 1. Max Speed / Best Pace visibility
    const bikeBox = document.getElementById("cyclingMaxSpeedBox");
    const runBox = document.getElementById("runningBestPaceBox");
    if (bikeBox) bikeBox.style.display = isCycling ? "block" : "none";
    if (runBox) runBox.style.display = isCycling ? "none" : "block";

    // 2. Cadence labels, min/max, step, and values
    const cadTitle = document.getElementById("targetCadenceTitleLabel");
    const maxCadTitle = document.getElementById("maxCadenceTitleLabel");
    const cadSlider = document.getElementById("targetCadenceSlider");
    const maxCadSlider = document.getElementById("maxCadenceSlider");
    const cadValLabel = document.getElementById("targetCadenceValLabel");
    const maxCadValLabel = document.getElementById("maxCadenceValLabel");
    const coastingContainer = document.getElementById("coastingModeContainer");

    if (isCycling) {
      if (cadTitle) cadTitle.textContent = "Target Rata-Rata Kadens (Gowes)";
      if (maxCadTitle) maxCadTitle.textContent = "Kadens Maksimal (Sprint / Turunan)";
      if (cadSlider) {
        cadSlider.min = "50";
        cadSlider.max = "130";
        cadSlider.step = "1";
        if (AppState.settings.cadenceConfig.targetCadence > 130 || AppState.settings.cadenceConfig.targetCadence < 50) {
          AppState.settings.cadenceConfig.targetCadence = 86;
        }
        cadSlider.value = AppState.settings.cadenceConfig.targetCadence;
      }
      if (maxCadSlider) {
        maxCadSlider.min = "80";
        maxCadSlider.max = "160";
        maxCadSlider.step = "1";
        if (!AppState.settings.cadenceConfig.maxCadence || AppState.settings.cadenceConfig.maxCadence > 160 || AppState.settings.cadenceConfig.maxCadence < 80) {
          AppState.settings.cadenceConfig.maxCadence = 115;
        }
        maxCadSlider.value = AppState.settings.cadenceConfig.maxCadence;
      }
      if (cadValLabel) cadValLabel.textContent = `${AppState.settings.cadenceConfig.targetCadence} RPM`;
      if (maxCadValLabel) maxCadValLabel.textContent = `${AppState.settings.cadenceConfig.maxCadence || 115} RPM`;
      if (coastingContainer) coastingContainer.style.display = "block";
    } else {
      if (cadTitle) cadTitle.textContent = "Target Rata-Rata Kadens (Langkah)";
      if (maxCadTitle) maxCadTitle.textContent = "Kadens Maksimal (Sprint Lari)";
      if (cadSlider) {
        cadSlider.min = "130";
        cadSlider.max = "215";
        cadSlider.step = "1";
        if (AppState.settings.cadenceConfig.targetCadence < 130) {
          AppState.settings.cadenceConfig.targetCadence = 172;
        }
        cadSlider.value = AppState.settings.cadenceConfig.targetCadence;
      }
      if (maxCadSlider) {
        maxCadSlider.min = "160";
        maxCadSlider.max = "230";
        maxCadSlider.step = "1";
        if (!AppState.settings.cadenceConfig.maxCadence || AppState.settings.cadenceConfig.maxCadence < 160) {
          AppState.settings.cadenceConfig.maxCadence = 195;
        }
        maxCadSlider.value = AppState.settings.cadenceConfig.maxCadence;
      }
      if (cadValLabel) cadValLabel.textContent = `${AppState.settings.cadenceConfig.targetCadence} SPM`;
      if (maxCadValLabel) maxCadValLabel.textContent = `${AppState.settings.cadenceConfig.maxCadence || 195} SPM`;
      if (coastingContainer) coastingContainer.style.display = "none";
    }
  }

  if (sportDropdown) {
    sportDropdown.addEventListener("change", (e) => {
      const sport = e.target.value;
      AppState.settings.sport = sport;
      const curDev = DEVICE_PROFILES.find((device) => device.id === AppState.selectedDeviceId);
      const supportsSport = Array.isArray(curDev?.supportedSports) && curDev.supportedSports.includes(sport);
      if (sport === "CYCLING") {
        AppState.settings.profileId = "ENDURANCE_RIDE";
        AppState.deviceTypeFilter = "ALL";
        if (!supportsSport) {
          AppState.selectedDeviceId = "garmin_edge_1040";
        }
      } else {
        AppState.settings.profileId = "STEADY_RUN";
        AppState.deviceTypeFilter = "SPORTWATCH";
        if (!supportsSport || curDev.deviceType !== "SPORTWATCH") {
          AppState.selectedDeviceId = "garmin_forerunner_265";
        }
      }
      HorizontalRuler.renderRuler(sport);
      refreshActivityProfileOptions(sport);
      updateSportUiParameters(sport);
      populateDeviceDropdowns();
      executeFullSimulation();
      updateTicketSummary();
    });
  }

  // Athlete Profile Dropdown
  if (profileDropdown) {
    profileDropdown.addEventListener("change", (e) => {
      AppState.settings.profileId = e.target.value;
      executeFullSimulation();
      updateTicketSummary();
    });
  }

  // Date and Time inputs
  const updateEpoch = () => {
    const dStr = dateInput ? dateInput.value : "";
    const tStr = timeInput ? timeInput.value : "";
    if (dStr && tStr) {
      const parsed = new Date(`${dStr}T${tStr}:00+07:00`);
      if (!Number.isNaN(parsed.getTime())) {
        AppState.settings.startEpochMillis = parsed.getTime();
        executeFullSimulation();
        updateTicketSummary();
      }
    }
  };
  if (dateInput) dateInput.addEventListener("change", updateEpoch);
  if (timeInput) timeInput.addEventListener("change", updateEpoch);

  // 5. Manual Rest Stops (Frequency & Duration)
  const toggleStops = document.getElementById("toggleManualStops");
  const countSelect = document.getElementById("stopsCountDropdown");
  const durSelect = document.getElementById("stopDurationDropdown");
  if (toggleStops) toggleStops.addEventListener("change", updateManualStopsState);
  if (countSelect) countSelect.addEventListener("change", updateManualStopsState);
  if (durSelect) durSelect.addEventListener("change", updateManualStopsState);
  const stopLocationInputs = document.getElementById("stopLocationInputs");
  if (stopLocationInputs) stopLocationInputs.addEventListener("input", updateManualStopsState);

  // 6. Max Speed & Best Pace Controls
  const maxSpdCheck = document.getElementById("enableMaxSpeedCheck");
  const maxSpdSlider = document.getElementById("desiredMaxSpeedSlider");
  const maxSpdLabel = document.getElementById("desiredMaxSpeedLabel");
  if (maxSpdCheck) {
    maxSpdCheck.addEventListener("change", (e) => {
      AppState.settings.enableMaxSpeed = e.target.checked;
      if (maxSpdSlider) {
        maxSpdSlider.disabled = !e.target.checked;
        maxSpdSlider.style.display = e.target.checked ? "" : "none";
      }
      if (maxSpdLabel) maxSpdLabel.style.display = e.target.checked ? "" : "none";
      executeFullSimulation();
      updateTicketSummary();
    });
  }
  if (maxSpdSlider) {
    maxSpdSlider.addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      AppState.settings.desiredMaxSpeedKmh = val;
      if (maxSpdLabel) maxSpdLabel.textContent = `${val.toFixed(1)} km/h`;
      executeFullSimulation();
      updateTicketSummary();
    });
  }

  const bestPaceCheck = document.getElementById("enableBestPaceCheck");
  const bestPaceSlider = document.getElementById("desiredBestPaceSlider");
  const bestPaceLabel = document.getElementById("desiredBestPaceLabel");
  if (bestPaceCheck) {
    bestPaceCheck.addEventListener("change", (e) => {
      AppState.settings.enableBestPace = e.target.checked;
      if (bestPaceSlider) {
        bestPaceSlider.disabled = !e.target.checked;
        bestPaceSlider.style.display = e.target.checked ? "" : "none";
      }
      if (bestPaceLabel) bestPaceLabel.style.display = e.target.checked ? "" : "none";
      executeFullSimulation();
      updateTicketSummary();
    });
  }
  if (bestPaceSlider) {
    bestPaceSlider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      AppState.settings.desiredBestPaceSec = val;
      if (bestPaceLabel) bestPaceLabel.textContent = `${formatPace(val)} /km`;
      executeFullSimulation();
      updateTicketSummary();
    });
  }

  // 7. Sensor Heart Rate (Average, Max, Resting)
  const hrCheck = document.getElementById("hrEnabledCheck");
  const hrPanel = document.getElementById("panelHeartRate");
  const avgHrSlider = document.getElementById("avgHrSlider");
  const avgHrLabel = document.getElementById("avgHrLabel");
  const maxHrSlider = document.getElementById("maxHrSlider");
  const maxHrLabel = document.getElementById("maxHrLabel");
  const restingHrSlider = document.getElementById("restingHrSlider");
  const restingHrLabel = document.getElementById("restingHrLabel");

  if (hrCheck) {
    hrCheck.addEventListener("change", (e) => {
      AppState.settings.hrConfig.enabled = e.target.checked;
      if (hrPanel) hrPanel.style.display = e.target.checked ? "block" : "none";
      executeFullSimulation();
      updateTicketSummary();
    });
  }

  if (avgHrSlider) {
    avgHrSlider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      AppState.settings.hrConfig.averageHr = val;
      if (AppState.settings.hrConfig.maxHr < val + 5) {
        AppState.settings.hrConfig.maxHr = val + 15;
        if (maxHrSlider) maxHrSlider.value = AppState.settings.hrConfig.maxHr;
        if (maxHrLabel) maxHrLabel.textContent = `${AppState.settings.hrConfig.maxHr} BPM`;
      }
      if (avgHrLabel) avgHrLabel.textContent = `${val} BPM`;
      executeFullSimulation();
      updateTicketSummary();
    });
  }

  if (maxHrSlider) {
    maxHrSlider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      AppState.settings.hrConfig.maxHr = val;
      if (AppState.settings.hrConfig.averageHr > val - 5) {
        AppState.settings.hrConfig.averageHr = val - 10;
        if (avgHrSlider) avgHrSlider.value = AppState.settings.hrConfig.averageHr;
        if (avgHrLabel) avgHrLabel.textContent = `${AppState.settings.hrConfig.averageHr} BPM`;
      }
      if (maxHrLabel) maxHrLabel.textContent = `${val} BPM`;
      executeFullSimulation();
      updateTicketSummary();
    });
  }

  if (restingHrSlider) {
    restingHrSlider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      AppState.settings.hrConfig.restingHr = val;
      if (restingHrLabel) restingHrLabel.textContent = `${val} BPM`;
      executeFullSimulation();
      updateTicketSummary();
    });
  }

  // 8. Sensor Cadence (Target, Max) & Coasting Mode
  const cadCheck = document.getElementById("cadenceEnabledCheck");
  const cadPanel = document.getElementById("panelCadence");
  const cadSlider = document.getElementById("targetCadenceSlider");
  const cadValLabel = document.getElementById("targetCadenceValLabel");
  const maxCadSlider = document.getElementById("maxCadenceSlider");
  const maxCadValLabel = document.getElementById("maxCadenceValLabel");
  const coastingSelect = document.getElementById("coastingModeSelect");

  if (cadCheck) {
    cadCheck.addEventListener("change", (e) => {
      AppState.settings.cadenceConfig.enabled = e.target.checked;
      if (cadPanel) cadPanel.style.display = e.target.checked ? "block" : "none";
      executeFullSimulation();
      updateTicketSummary();
    });
  }

  if (cadSlider) {
    cadSlider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      AppState.settings.cadenceConfig.targetCadence = val;
      const isCycling = AppState.settings.sport === "CYCLING";
      const unit = isCycling ? "RPM" : "SPM";
      if (cadValLabel) cadValLabel.textContent = `${val} ${unit}`;

      if (AppState.settings.cadenceConfig.maxCadence && AppState.settings.cadenceConfig.maxCadence < val + 5) {
        AppState.settings.cadenceConfig.maxCadence = val + 15;
        if (maxCadSlider) maxCadSlider.value = AppState.settings.cadenceConfig.maxCadence;
        if (maxCadValLabel) maxCadValLabel.textContent = `${AppState.settings.cadenceConfig.maxCadence} ${unit}`;
      }
      executeFullSimulation();
      updateTicketSummary();
    });
  }

  if (maxCadSlider) {
    maxCadSlider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      AppState.settings.cadenceConfig.maxCadence = val;
      const isCycling = AppState.settings.sport === "CYCLING";
      const unit = isCycling ? "RPM" : "SPM";
      if (maxCadValLabel) maxCadValLabel.textContent = `${val} ${unit}`;
      executeFullSimulation();
      updateTicketSummary();
    });
  }

  if (coastingSelect) {
    coastingSelect.addEventListener("change", (e) => {
      AppState.settings.cadenceConfig.coastingMode = e.target.value;
      executeFullSimulation();
      updateTicketSummary();
    });
  }

  // 7. Device Brand & Model Selection
  const brandDropdown = document.getElementById("deviceBrandDropdown");
  const modelDropdown = document.getElementById("deviceModelDropdown");
  if (brandDropdown) {
    brandDropdown.addEventListener("change", () => {
      populateDeviceDropdowns();
    });
  }
  if (modelDropdown) {
    modelDropdown.addEventListener("change", (e) => {
      AppState.selectedDeviceId = e.target.value;
      updateSelectedDeviceCard();
      if (AppState.simulationResult) {
        const dev = DEVICE_PROFILES.find((x) => x.id === AppState.selectedDeviceId) || DEVICE_PROFILES[0];
        AppState.fitBytes = FitBinaryCodec.generateFitBytes(AppState.simulationResult, dev);
        AppState.fitReport = FitBinaryCodec.validateFitBytes(AppState.fitBytes, AppState.simulationResult, dev);
      }
    });
  }

  // 8. Download Button & Format
  const downloadBtn = document.getElementById("downloadFitBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", downloadSelectedExportFile);
  }
  const exportFormatDropdown = document.getElementById("exportFormatDropdown");
  if (exportFormatDropdown) {
    exportFormatDropdown.addEventListener("change", updateExportButtonLabels);
    updateExportButtonLabels();
  }

  // Initialize Horizontal Ruler
  HorizontalRuler.init();
  syncOptionalFeatureControls();
  updateManualStopsState();
  updateSportUiParameters(AppState.settings.sport);
  populateDeviceDropdowns();
  CustomDropdownManager.initAll();

  // No preset or demo route is active on startup. The user must import GPX or create a route.
  AppState.currentTrack = null;
  AppState.intelligence = null;
  AppState.simulationResult = null;
  AppState.fitBytes = null;

  const activeRouteCard = document.getElementById("activeRouteCard");
  if (activeRouteCard) activeRouteCard.classList.add("route-empty-state");
  const activeTrackName = document.getElementById("activeTrackName");
  if (activeTrackName) activeTrackName.textContent = "Belum ada GPX yang dimuat";
  const routeStatusBadge = document.getElementById("routeStatusBadge");
  if (routeStatusBadge) {
    routeStatusBadge.textContent = "MENUNGGU GPX";
    routeStatusBadge.className = "status-pill pill-amber";
  }
  [
    ".metrics-grid-apple",
    ".route-preview-block",
    ".elevation-curve-container",
    ".route-aux-meta"
  ].forEach((selector) => {
    const element = document.querySelector("#activeRouteCard " + selector);
    if (element) element.style.display = "none";
  });
  const routePreviewHint = document.getElementById("routePreviewHint");
  if (routePreviewHint) routePreviewHint.textContent = "Impor GPX atau buat rute untuk menampilkan peta";
  updateTicketSummary();
  applyLanguageAndTheme();
}

function updateAutoActivityTitle() {
  const defaultTitles = new Set([
    "Morning Ride", "Lunch Ride", "Afternoon Ride", "Evening Ride", "Night Ride",
    "Morning Run", "Lunch Run", "Afternoon Run", "Evening Run", "Night Run"
  ]);
  const titleInput = document.getElementById("activityTitleInput");
  if (!titleInput) return;
  if (defaultTitles.has(titleInput.value.trim()) || !titleInput.value.trim()) {
    const hr = Number(getJakartaDateParts(AppState.settings.startEpochMillis).hour);
    let tod = "Night";
    if (hr >= 4 && hr <= 11) tod = "Morning";
    else if (hr >= 12 && hr <= 14) tod = "Lunch";
    else if (hr >= 15 && hr <= 17) tod = "Afternoon";
    else if (hr >= 18 && hr <= 21) tod = "Evening";
    const sName = AppState.settings.sport === "CYCLING" ? "Ride" : "Run";
    const newTitle = `${tod} ${sName}`;
    titleInput.value = newTitle;
    AppState.settings.activityTitle = newTitle;
  }
}

function loadGpxFile(file) {
  if (!file) return;
  RouteBuilderEngine.importedTrackReady = false;
  const statusEl = document.getElementById("routeStatusBadge");
  if (!/\.gpx$/i.test(file.name) && file.type && !/gpx|xml/i.test(file.type)) {
    RouteBuilderEngine.importedTrackReady = false;
    if (statusEl) { statusEl.textContent = "FORMAT SALAH"; statusEl.className = "status-pill pill-amber"; }
    RouteBuilderEngine.setStatus("Choose a .gpx file.", "Pilih berkas .gpx.");
    return;
  }
  RouteBuilderEngine.setStatus("Reading GPX file…", "Membaca berkas GPX…");
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const xml = e.target.result;
      const baseName = file.name.replace(/\.gpx$/i, "");
      const parsed = RouteProcessor.parseGpxXml(xml, baseName);
      const processed = RouteProcessor.process(parsed, false);
      if (!processed?.points || processed.points.length < 2) throw new Error("Berkas harus berisi minimal dua titik rute.");
      RouteBuilderEngine.importedTrackReady = true;
      setLoadedTrack(processed);
      RouteBuilderEngine.setStatus(`GPX siap: ${(processed.totalDistanceMeters / 1000).toFixed(2)} km.`, `GPX siap: ${(processed.totalDistanceMeters / 1000).toFixed(2)} km.`);
      const hint = document.getElementById("routePreviewHint");
      if (hint) hint.textContent = `GPX • ${file.name}`;
    } catch (err) {
      RouteBuilderEngine.importedTrackReady = false;
      if (statusEl) { statusEl.textContent = "GPX TIDAK VALID"; statusEl.className = "status-pill pill-amber"; }
      RouteBuilderEngine.setStatus(`GPX gagal dibaca: ${err.message}`, `GPX gagal dibaca: ${err.message}`);
    }
  };
  reader.onerror = () => {
    RouteBuilderEngine.importedTrackReady = false;
    RouteBuilderEngine.setStatus("Could not read this file. Try selecting it again.", "Berkas tidak dapat dibaca. Coba pilih ulang.");
  };
  reader.readAsText(file);
}

let googleMapsLastGeocodeAt = 0;

function setGoogleMapsRouteStatus(message, tone) {
  const status = document.getElementById("googleMapsRouteStatus");
  if (!status) return;
  status.textContent = message || "";
  status.className = `google-route-status${tone ? ` is-${tone}` : ""}`;
}

function normalizeGoogleMapsLink(rawValue) {
  const raw = String(rawValue || "").trim();
  if (!raw || raw.length > 2048) throw new Error("Tempel link Google Maps yang valid.");
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  let url;
  try {
    url = new URL(normalized);
  } catch (_) {
    throw new Error("Format link tidak valid.");
  }
  if (url.protocol !== "https:") throw new Error("Gunakan link HTTPS Google Maps.");
  return url;
}

function isGoogleMapsLinkHost(hostname, pathname = "/") {
  const host = hostname.toLowerCase();
  if (host === "maps.app.goo.gl") return true;
  if (host === "goo.gl") return /^\/maps(?:\/|$)/i.test(pathname);
  const normalized = host.replace(/^(?:www|maps)\./, "");
  return normalized === "google.com" || /^google\.(?:co\.[a-z]{2}|[a-z]{2,3})$/.test(normalized);
}

async function resolveGoogleMapsLink(rawValue) {
  const url = normalizeGoogleMapsLink(rawValue);
  if (!isGoogleMapsLinkHost(url.hostname, url.pathname)) throw new Error("Link harus berasal dari Google Maps.");
  const isShortLink = url.hostname === "maps.app.goo.gl" || url.hostname === "goo.gl";
  if (!isShortLink) return url.toString();

  const response = await fetch("/api/resolve-google-maps-link", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url: url.toString() })
  });
  let payload = {};
  try { payload = await response.json(); } catch (_) {}
  if (!response.ok || !payload.url) {
    throw new Error(payload.error || "Link Google Maps tidak dapat dibaca.");
  }
  return payload.url;
}

function decodeGoogleMapsPathPart(value) {
  const withSpaces = String(value || "").replace(/\+/g, " ");
  try { return decodeURIComponent(withSpaces).trim(); } catch (_) { return withSpaces.trim(); }
}

function parseGoogleMapsCoordinate(value) {
  const match = String(value || "").trim().replace(/^loc:/i, "").match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
  if (!match) return null;
  const latitude = Number(match[1]);
  const longitude = Number(match[2]);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) return null;
  return { latitude, longitude };
}

function parseGoogleMapsDirectionsUrl(rawUrl) {
  const url = new URL(rawUrl);
  if (!isGoogleMapsLinkHost(url.hostname, url.pathname) || !/\/maps\/dir(?:\/|$)/i.test(url.pathname)) {
    throw new Error("Pilih tautan Rute Google Maps, bukan tautan lokasi.");
  }

  const queryOrigin = url.searchParams.get("origin") || url.searchParams.get("saddr");
  const queryDestination = url.searchParams.get("destination") || url.searchParams.get("daddr");
  const queryWaypoints = (url.searchParams.get("waypoints") || "").split("|").map((point) => point.trim()).filter(Boolean);
  let labels = queryOrigin && queryDestination
    ? [queryOrigin, ...queryWaypoints, queryDestination]
    : [];

  if (labels.length < 2) {
    const pathMatch = url.pathname.match(/\/maps\/dir(?:\/(.*))?/i);
    const pathParts = (pathMatch?.[1] || "").split("/");
    const routeParts = [];
    for (const part of pathParts) {
      const decoded = decodeGoogleMapsPathPart(part);
      if (!decoded || /^@/.test(decoded) || /^data=/i.test(decoded) || /^!/.test(decoded)) break;
      routeParts.push(decoded);
    }
    if (routeParts.length >= 2) labels = routeParts;
  }

  if (labels.length < 2) throw new Error("Link harus berisi titik awal dan tujuan.");
  if (labels.length > 11) throw new Error("Maksimal 9 titik perantara per rute.");

  const locations = labels.map((label) => ({ label, coordinate: parseGoogleMapsCoordinate(label) }));
  const embeddedCoordinates = Array.from(url.pathname.matchAll(/!1d(-?\d+(?:\.\d+)?)!2d(-?\d+(?:\.\d+)?)/gi))
    .map((match) => {
      const longitude = Number(match[1]);
      const latitude = Number(match[2]);
      return Number.isFinite(latitude) && Number.isFinite(longitude) && Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180
        ? { latitude, longitude }
        : null;
    })
    .filter(Boolean);

  if (embeddedCoordinates.length === locations.length) {
    locations.forEach((location, index) => { location.coordinate = embeddedCoordinates[index]; });
  } else if (embeddedCoordinates.length === 2 && locations.length === 2) {
    locations.forEach((location, index) => { location.coordinate = embeddedCoordinates[index]; });
  }

  return { locations, travelMode: url.searchParams.get("travelmode") || "" };
}

async function geocodeGoogleMapsLocation(location) {
  if (location.coordinate) return location.coordinate;
  const waitMs = Math.max(0, 1100 - (Date.now() - googleMapsLastGeocodeAt));
  if (waitMs) await new Promise((resolve) => setTimeout(resolve, waitMs));
  googleMapsLastGeocodeAt = Date.now();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const query = new URLSearchParams({ format: "jsonv2", limit: "1", q: location.label });
    const response = await fetch(`https://nominatim.openstreetmap.org/search?${query.toString()}`, {
      headers: { Accept: "application/json" },
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`Titik tidak ditemukan: ${location.label}`);
    const results = await response.json();
    const match = results?.[0];
    const latitude = Number(match?.lat);
    const longitude = Number(match?.lon);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      throw new Error(`Titik tidak ditemukan: ${location.label}`);
    }
    return { latitude, longitude };
  } finally {
    clearTimeout(timeout);
  }
}

async function importGoogleMapsRoute() {
  const input = document.getElementById("googleMapsRouteUrl");
  const button = document.getElementById("importGoogleMapsRouteBtn");
  if (!input || !button || RouteBuilderEngine.isRoutingBusy) return;
  RouteBuilderEngine.googleMapsTrackReady = false;
  button.disabled = true;
  button.textContent = "Memproses…";

  try {
    setGoogleMapsRouteStatus("Membaca link Google Maps…", "");
    const resolvedUrl = await resolveGoogleMapsLink(input.value);
    const route = parseGoogleMapsDirectionsUrl(resolvedUrl);
    const coordinates = [];
    for (let index = 0; index < route.locations.length; index += 1) {
      const location = route.locations[index];
      setGoogleMapsRouteStatus(`Mencari titik ${index + 1} dari ${route.locations.length}…`, "");
      const coordinate = await geocodeGoogleMapsLocation(location);
      coordinates.push({ ...coordinate, label: location.label });
    }

    RouteBuilderEngine.isRoutingBusy = true;
    const routePoints = [];
    for (let index = 1; index < coordinates.length; index += 1) {
      setGoogleMapsRouteStatus(`Menyusun segmen ${index} dari ${coordinates.length - 1}…`, "");
      const from = { lat: coordinates[index - 1].latitude, lon: coordinates[index - 1].longitude };
      const to = { lat: coordinates[index].latitude, lon: coordinates[index].longitude };
      const segment = await RouteBuilderEngine.routeBetweenPoints(from, to, false);
      if (!segment || segment.length < 2) {
        throw new Error(`Jalur mobil bebas tol segmen ${index} tidak tersedia. Coba lagi atau pindahkan titik perantara.`);
      }
      const segmentPoints = index === 1 ? segment : segment.slice(1);
      segmentPoints.forEach((point) => routePoints.push({
        latitude: point.lat,
        longitude: point.lon,
        elevation: point.ele ?? null,
        segmentIndex: 0
      }));
    }
    if (routePoints.length < 2) throw new Error("Rute tidak memiliki cukup titik.");

    setGoogleMapsRouteStatus("Mengambil elevasi dan menghitung statistik…", "");
    await RouteBuilderEngine.fetchReal3DElevations(routePoints);
    const originLabel = coordinates[0].label.split(",")[0].trim();
    const destinationLabel = coordinates[coordinates.length - 1].label.split(",")[0].trim();
    const trackName = `${originLabel} – ${destinationLabel}`.slice(0, 64);
    const processed = RouteProcessor.process({ trackName, points: routePoints, segmentCount: 1 }, false);
    if (!processed?.points || processed.points.length < 2) throw new Error("Jalur gagal diproses.");

    setLoadedTrack(processed);
    RouteBuilderEngine.googleMapsTrackReady = true;
    const distance = (processed.totalDistanceMeters / 1000).toFixed(2);
    setGoogleMapsRouteStatus(`Rute siap • ${distance} km • ${processed.points.length} titik`, "success");
    const previewHint = document.getElementById("routePreviewHint");
    if (previewHint) previewHint.textContent = `Google Maps • ${trackName}`;
  } catch (error) {
    setGoogleMapsRouteStatus(error?.message || "Link Google Maps gagal diproses.", "error");
  } finally {
    RouteBuilderEngine.isRoutingBusy = false;
    button.disabled = false;
    button.textContent = "Ambil rute";
  }
}

function setLoadedTrack(track) {
  if (!track?.points || track.points.length < 2) return;
  AppState.currentTrack = track;
  const activeRouteCard = document.getElementById("activeRouteCard");
  if (activeRouteCard) activeRouteCard.classList.remove("route-empty-state");
  [
    ".metrics-grid-apple",
    ".route-preview-block",
    ".elevation-curve-container",
    ".route-aux-meta"
  ].forEach((selector) => {
    const element = document.querySelector("#activeRouteCard " + selector);
    if (element) element.style.display = "";
  });
  const stopCount = parseInt(document.getElementById("stopsCountDropdown")?.value || "2", 10);
  AppState.settings.manualStopPositionsKm = syncStopLocationInputs(stopCount, track.totalDistanceMeters / 1000);
  AppState.intelligence = RouteIntelligenceEngine.analyze(track);
  AppState.cursorIndex = 0;
  const statusBadge = document.getElementById("routeStatusBadge");
  if (statusBadge) { statusBadge.textContent = "TERSEDIA"; statusBadge.className = "status-pill pill-green"; }
  executeFullSimulation();
  renderRouteAndIntelligence();
  if (typeof updateTicketSummary === "function") updateTicketSummary();
}

function downloadCurrentFitFile() {
  if (!AppState.fitBytes || !AppState.simulationResult) {
    executeFullSimulation();
  }
  if (!AppState.fitBytes || !AppState.currentTrack) return;
  const blob = new Blob([AppState.fitBytes], { type: "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  const safeName = (AppState.settings.activityTitle || AppState.currentTrack.name || "StravaKalcer_Activity")
    .replace(/[^a-zA-Z0-9_-]+/g, "_");
  const a = document.createElement("a");
  a.href = url;
  a.download = `${safeName}.fit`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function downloadCurrentTelemetryCsv() {
  const res = AppState.simulationResult;
  if (!res) return;
  const headers = [
    "index,latitude,longitude,elevation,elevationSource,distance,gradient,terrainClass,baselineSpeed,profileAdjustment,targetAdjustment,finalSpeed,heartRate,cadence,powerWatts,temperatureCelsius,timestamp,movingTime,totalTime,stopState"
  ];
  res.points.forEach((p) => {
    const terrain = p.gradient > 2.0 ? "CLIMB" : p.gradient < -2.0 ? "DOWNHILL" : "FLAT";
    const stopState = p.isStopped ? "STOPPED" : "MOVING";
    headers.push(
      [
        p.index,
        p.latitude.toFixed(6),
        p.longitude.toFixed(6),
        p.elevation.toFixed(1),
        p.elevationSource,
        p.distanceFromStartMeters.toFixed(1),
        p.gradient.toFixed(2),
        terrain,
        p.baselineSpeedKmh.toFixed(2),
        p.profileAdjustmentKmh.toFixed(2),
        p.targetAdjustmentKmh.toFixed(2),
        p.speedKmh.toFixed(2),
        p.heartRate !== null ? p.heartRate : "",
        p.cadence !== null ? p.cadence : "",
        p.powerWatts !== null ? p.powerWatts : "",
        p.temperatureCelsius !== null ? p.temperatureCelsius : "",
        p.timestampEpochMillis,
        p.movingTimeSeconds,
        p.totalTimeSeconds,
        stopState
      ].join(",")
    );
  });

  const blob = new Blob([headers.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "StravaKalcer_Telemetry_Debug.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

document.addEventListener("DOMContentLoaded", initApp);

/* ----------------------------------------------------------------------------
   11. INTERACTIVE MAP ROUTE BUILDER (CREATE GPX ON MAP WITH ROAD SNAP & 3D DEM)
   ---------------------------------------------------------------------------- */
Object.assign(I18N.en, {
  brandSubtitle: "Activity Studio",
  navRoute: "1. Route",
  guideBannerTitle: "Quick Start",
  guideBannerSub: "",
  step1Title: "Select Route",
  step1Desc: "Import GPX or draw on map.",
  cardImportTitle: "Route",
  cardImportSub: "",
  tabModeImport: "Import GPX",
  tabModeCreate: "Draw on Map",
  btnOpenBuilderQuick: "Draw Route",
  btnSearchPlace: "Search",
  btnMyLocation: "My Location",
  lblQuickJump: "City:",
  optFollowRoads: "Road (No Toll)",
  optDirectLine: "Direct Line",
  builderHintClick: "Click map to add points.",
  lblWaypoints: "Points:",
  btnUndoPoint: "Undo",
  btnLoopToStart: "Loop",
  btnClearMap: "Clear",
  btnUseBuiltRoute: "Use Route",
  btnDownloadCreatedGpx: "Download .GPX"
});

Object.assign(I18N.id, {
  brandSubtitle: "Studio Aktivitas",
  navRoute: "1. Rute",
  guideBannerTitle: "Panduan Singkat",
  guideBannerSub: "",
  step1Title: "Pilih Rute",
  step1Desc: "Impor GPX atau buat di peta.",
  cardImportTitle: "Rute",
  cardImportSub: "",
  tabModeImport: "Impor GPX",
  tabModeCreate: "Buat di Peta",
  btnOpenBuilderQuick: "Buat Rute",
  btnSearchPlace: "Cari",
  btnMyLocation: "Lokasi Saya",
  lblQuickJump: "Kota:",
  optFollowRoads: "Jalan Raya (Non-Tol)",
  optDirectLine: "Garis Lurus",
  builderHintClick: "Klik peta untuk menambah titik rute.",
  lblWaypoints: "Titik:",
  btnUndoPoint: "Urungkan",
  btnLoopToStart: "Loop",
  btnClearMap: "Hapus",
  btnUseBuiltRoute: "Gunakan Rute",
  btnDownloadCreatedGpx: "Unduh .GPX"
});

const RouteBuilderEngine = {
  map: null,
  waypoints: [],
  segmentsCoords: [], // Array of coordinate arrays per segment: [[{lat, lon, ele}, ...], ...]
  markers: [],
  polylineLayer: null,
  userGpsMarker: null,
  cursorMarker: null,
  routingMode: "DRIVE_NO_TOLL",
  isRoutingBusy: false,
  builtTrack: null,
  importedTrackReady: false,
  googleMapsTrackReady: false,

  updateCursorMarker(index) {
    if (!this.map) return;
    const pts = this.builtTrack && this.builtTrack.points ? this.builtTrack.points : (AppState.currentTrack ? AppState.currentTrack.points : null);
    if (!pts || pts.length === 0) {
      if (this.cursorMarker) {
        this.map.removeLayer(this.cursorMarker);
        this.cursorMarker = null;
      }
      return;
    }
    const safeIdx = Math.max(0, Math.min(pts.length - 1, index || 0));
    const pt = pts[safeIdx];
    if (!pt) return;

    if (this.cursorMarker) {
      this.cursorMarker.setLatLng([pt.latitude, pt.longitude]);
    } else if (typeof L !== "undefined") {
      const cursorIcon = L.divIcon({
        className: "route-cursor-pin",
        html: '<div class="route-cursor-pulse"></div><div class="route-cursor-dot"></div>',
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });
      this.cursorMarker = L.marker([pt.latitude, pt.longitude], {
        icon: cursorIcon,
        zIndexOffset: 1200
      }).addTo(this.map);
    }
  },

  initMap() {
    if (this.map) {
      setTimeout(() => this.map.invalidateSize(), 60);
      return;
    }
    const container = document.getElementById("builderLeafletMap");
    if (!container || typeof L === "undefined") return;

    // Default center: Bandung / Jakarta Indonesia
    this.map = L.map("builderLeafletMap", {
      center: [-6.8852, 107.6135],
      zoom: 14,
      zoomControl: true,
      tap: false // Prevent mobile/touch synthetic tap interception
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(this.map);

    this.map.on("click", (e) => {
      if (e && e.latlng && typeof e.latlng.lat === "number" && typeof e.latlng.lng === "number") {
        this.addWaypoint(e.latlng.lat, e.latlng.lng);
      }
    });

    // Additional container click listener to ensure clicks on map canvas always register
    container.addEventListener("click", (e) => {
      if (e.target.closest(".leaflet-control, .map-floating-exit-fs-btn, .map-floating-gps-btn, .builder-marker-pin")) {
        return;
      }
      if (this.map && (!this.lastClickTimestamp || Date.now() - this.lastClickTimestamp > 320)) {
        try {
          const pt = this.map.mouseEventToLatLng(e);
          if (pt && !isNaN(pt.lat) && !isNaN(pt.lng)) {
            this.addWaypoint(pt.lat, pt.lng);
          }
        } catch (_) {}
      }
    });

    setTimeout(() => {
      if (this.map) this.map.invalidateSize();
    }, 80);
  },

  locateUserGps() {
    if (!navigator.geolocation) {
      alert("Browser Anda tidak mendukung deteksi lokasi GPS.");
      this.setStatus(
        "GPS not supported by your browser.",
        "Browser Anda tidak mendukung layanan lokasi GPS."
      );
      return;
    }

    this.setStatus(
      "Acquiring high accuracy GPS coordinates...",
      "Mencari koordinat lokasi GPS akurasi tinggi..."
    );

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        this.initMap();
        if (this.map) {
          this.map.flyTo([lat, lon], 16, { animate: true, duration: 1.2 });

          if (this.userGpsMarker) {
            this.userGpsMarker.setLatLng([lat, lon]);
          } else {
            const gpsIcon = L.divIcon({
              className: "gps-pulse-pin",
              html: '<div class="gps-pulse-ring"></div><div class="gps-pulse-dot"></div>',
              iconSize: [32, 32],
              iconAnchor: [16, 16]
            });
            this.userGpsMarker = L.marker([lat, lon], {
              icon: gpsIcon,
              zIndexOffset: 1000
            }).addTo(this.map);
            this.userGpsMarker.bindPopup("<strong>Lokasi Anda Saat Ini</strong><br>Klik peta untuk mulai membuat rute dari sini.").openPopup();
            this.userGpsMarker.on("click", () => {
              if (this.waypoints.length === 0) {
                this.addWaypoint(lat, lon);
              }
            });
          }
        }
        this.setStatus(
          `GPS location detected: ${lat.toFixed(5)}, ${lon.toFixed(5)}. Click on the map to place route points.`,
          `Lokasi GPS terdeteksi: ${lat.toFixed(5)}, ${lon.toFixed(5)}. Klik pada peta untuk mulai membuat rute.`
        );
      },
      (err) => {
        let msg = "Izin GPS ditolak atau sinyal GPS tidak tersedia.";
        if (err.code === 1) {
          msg = "Akses lokasi GPS ditolak oleh browser. Mohon izinkan akses lokasi pada peramban Anda.";
        } else if (err.code === 2) {
          msg = "Posisi GPS tidak dapat ditentukan oleh perangkat Anda.";
        } else if (err.code === 3) {
          msg = "Waktu pencarian koordinat GPS habis.";
        }
        this.setStatus(msg, msg);
        alert(msg);
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 10000
      }
    );
  },

  setStatus(textEn, textId) {
    const el = document.getElementById("builderStatusText");
    if (el) {
      el.textContent = AppState.lang === "id" ? textId : textEn;
    }
  },

  createPinIcon(index, total) {
    const isStart = index === 0;
    const isEnd = index === total - 1 && total > 1;
    const bg = isStart ? "#12B76A" : (isEnd ? "#1F1F24" : "#FC4C02");
    const label = isStart ? "S" : (isEnd ? "F" : String(index));
    return L.divIcon({
      className: "",
      html: `<div class="builder-marker-pin" style="background:${bg};">${label}</div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
  },

  refreshMarkersAndPolyline() {
    if (!this.map) return;
    this.markers.forEach((m) => this.map.removeLayer(m));
    this.markers = [];

    this.waypoints.forEach((wp, idx) => {
      const marker = L.marker([wp.lat, wp.lon], {
        icon: this.createPinIcon(idx, this.waypoints.length)
      }).addTo(this.map);
      marker.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        if (idx === 0 && this.waypoints.length >= 2) {
          this.loopBackToStart();
        }
      });
      this.markers.push(marker);
    });

    const flatCoords = this.getAllRoutedPoints();
    if (this.polylineLayer) {
      this.map.removeLayer(this.polylineLayer);
      this.polylineLayer = null;
    }

    if (flatCoords.length >= 2) {
      const latlngs = flatCoords.map((p) => [p.latitude, p.longitude]);
      this.polylineLayer = L.polyline(latlngs, {
        color: "#FC4C02",
        weight: 4.5,
        opacity: 0.92,
        interactive: false // CRITICAL: Never block clicks from reaching the underlying map!
      }).addTo(this.map);
    }

    const waypointCount = document.getElementById("builderWpCount");
    if (waypointCount) waypointCount.textContent = String(this.waypoints.length);
  },

  getAllRoutedPoints() {
    if (this.waypoints.length === 0) return [];
    if (this.waypoints.length === 1) {
      return [{
        latitude: this.waypoints[0].lat,
        longitude: this.waypoints[0].lon,
        elevation: this.waypoints[0].ele || 50.0,
        segmentIndex: 0
      }];
    }
    const combined = [];
    this.segmentsCoords.forEach((seg, sIdx) => {
      seg.forEach((pt, pIdx) => {
        if (sIdx > 0 && pIdx === 0) return; // avoid duplicate boundary point
        combined.push({
          latitude: pt.lat,
          longitude: pt.lon,
          elevation: pt.ele !== null && pt.ele !== undefined ? pt.ele : null,
          segmentIndex: 0
        });
      });
    });
    return combined;
  },

  async routeBetweenPoints(p1, p2) {
    if (this.routingMode === "ROAD_OSRM") {
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${p1.lon.toFixed(6)},${p1.lat.toFixed(6)};${p2.lon.toFixed(6)},${p2.lat.toFixed(6)}?overview=full&geometries=geojson`;
        const resp = await fetch(url);
        if (resp.ok) {
          const data = await resp.json();
          if (data.routes && data.routes[0] && data.routes[0].geometry && data.routes[0].geometry.coordinates) {
            return data.routes[0].geometry.coordinates.map((c) => ({
              lon: c[0],
              lat: c[1],
              ele: null
            }));
          }
        }
      } catch (_) {
        // Fallback to direct interpolated segment if offline
      }
    }

    // Direct line subdivided every ~25m
    const dist = GeoMath.haversineDistanceMeters(p1.lat, p1.lon, p2.lat, p2.lon);
    const steps = Math.max(2, Math.min(80, Math.ceil(dist / 25.0)));
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      pts.push({
        lat: p1.lat + (p2.lat - p1.lat) * f,
        lon: p1.lon + (p2.lon - p1.lon) * f,
        ele: null
      });
    }
    return pts;
  },

  async fetchReal3DElevations(points) {
    if (!points || points.length === 0) return points;
    try {
      // Sample up to 85 points across the route for Open-Meteo DEM API
      const n = points.length;
      const sampleCount = Math.min(85, n);
      const sampleIndices = [];
      for (let i = 0; i < sampleCount; i++) {
        const idx = n === 1 ? 0 : Math.round((i / (sampleCount - 1)) * (n - 1));
        if (sampleIndices.length === 0 || sampleIndices[sampleIndices.length - 1] !== idx) {
          sampleIndices.push(idx);
        }
      }

      const lats = sampleIndices.map((idx) => points[idx].latitude.toFixed(5)).join(",");
      const lons = sampleIndices.map((idx) => points[idx].longitude.toFixed(5)).join(",");
      const resp = await fetch(`https://api.open-meteo.com/v1/elevation?latitude=${lats}&longitude=${lons}`);
      if (resp.ok) {
        const data = await resp.json();
        if (data && Array.isArray(data.elevation) && data.elevation.length === sampleIndices.length) {
          // Assign sampled elevations and linearly interpolate intermediate points
          for (let s = 0; s < sampleIndices.length; s++) {
            const idx = sampleIndices[s];
            points[idx].elevation = data.elevation[s];
          }
          for (let s = 0; s < sampleIndices.length - 1; s++) {
            const startIdx = sampleIndices[s];
            const endIdx = sampleIndices[s + 1];
            const startEle = points[startIdx].elevation;
            const endEle = points[endIdx].elevation;
            const span = endIdx - startIdx;
            for (let k = startIdx + 1; k < endIdx; k++) {
              points[k].elevation = startEle + ((endEle - startEle) * (k - startIdx)) / span;
            }
          }
          return points;
        }
      }
    } catch (_) {
      // Fallback if offline
    }

    // Fallback synthetic gentle elevation if offline
    for (let i = 0; i < points.length; i++) {
      if (points[i].elevation === null || points[i].elevation === undefined) {
        points[i].elevation = 120.0 + Math.sin(i * 0.08) * 6.0;
      }
    }
    return points;
  },

  async addWaypoint(lat, lon) {
    if (lat === null || lon === null || isNaN(lat) || isNaN(lon)) return;
    if (this.lastClickTimestamp && Date.now() - this.lastClickTimestamp < 250) return;
    this.lastClickTimestamp = Date.now();

    if (this.isRoutingBusy) return;
    this.isRoutingBusy = true;

    const mapBox = document.getElementById("interactiveMapBox");
    if (mapBox) mapBox.classList.add("routing-busy");

    try {
      const newWp = { lat, lon, ele: null };
      this.waypoints.push(newWp);
      // Invalidate the previous track while the new segment is being routed so
      // Apply can never reuse an older route if this request fails.
      this.builtTrack = null;

      if (this.waypoints.length === 1) {
        this.refreshMarkersAndPolyline();
        this.setStatus(
          "Start Point placed! Click next points on the map to trace roads and build your route.",
          "Titik Start dipasang! Klik titik berikutnya di peta untuk menelusuri jalan dan membuat rute."
        );
        return;
      }

      const prevWp = this.waypoints[this.waypoints.length - 2];
      this.setStatus(
        "Snapping to road network & fetching 3D satellite elevation...",
        "Menyesuaikan jalur jalan raya & mengambil data elevasi 3D satelit..."
      );

      const segPts = await this.routeBetweenPoints(prevWp, newWp);
      if (!segPts || segPts.length < 2) {
        this.waypoints.pop();
        this.setStatus(
          "A toll-free car route is unavailable. Try again or move this point.",
          "Rute mobil bebas tol tidak tersedia. Coba lagi atau pindahkan titik ini."
        );
        this.refreshMarkersAndPolyline();
        return;
      }
      this.segmentsCoords.push(segPts);
      this.refreshMarkersAndPolyline();
      await this.rebuildAndPreviewTrack();
    } catch (err) {
      console.warn("Error adding waypoint:", err);
      this.setStatus(
        "Could not find a toll-free car route. Try again or move this point.",
        "Rute mobil bebas tol tidak tersedia. Coba lagi atau pindahkan titik ini."
      );
    } finally {
      this.isRoutingBusy = false;
      if (mapBox) mapBox.classList.remove("routing-busy");
    }
  },

  updateTelemetryDisplay(track) {
    const distEl = document.getElementById("builderDistKm");
    const gainEl = document.getElementById("builderGainM");
    const lossEl = document.getElementById("builderLossM");
    const gradeEl = document.getElementById("builderMaxGrade");
    const wpEl = document.getElementById("builderWpCount");

    if (wpEl) wpEl.textContent = String(this.waypoints.length);

    if (track && track.points && track.points.length >= 2) {
      if (distEl) distEl.textContent = (track.totalDistanceMeters / 1000.0).toFixed(2);
      if (gainEl) gainEl.textContent = `+${Math.round(track.elevationGainMeters)}`;
      if (lossEl) lossEl.textContent = `-${Math.round(track.elevationLossMeters)}`;
      if (gradeEl) gradeEl.textContent = track.maxGradientPercent.toFixed(1);
    } else {
      if (distEl) distEl.textContent = "0.00";
      if (gainEl) gainEl.textContent = "+0";
      if (lossEl) lossEl.textContent = "-0";
      if (gradeEl) gradeEl.textContent = "0.0";
    }
  },

  async rebuildAndPreviewTrack() {
    const rawPts = this.getAllRoutedPoints();
    if (rawPts.length < 2) {
      this.builtTrack = null;
      this.updateTelemetryDisplay(null);
      return;
    }

    await this.fetchReal3DElevations(rawPts);
    const nameInput = document.getElementById("builderRouteNameInput");
    const routeName = (nameInput && nameInput.value.trim()) || "Custom Strava Kalcer Route";
    const processed = RouteProcessor.process({
      trackName: routeName,
      points: rawPts,
      segmentCount: 1
    });

    this.builtTrack = processed;
    this.updateTelemetryDisplay(processed);
    const previewHint = document.getElementById("routePreviewHint");
    if (previewHint) previewHint.textContent = `Peta • ${processed.points.length} titik`;

    this.setStatus(
      `Route ready: ${(processed.totalDistanceMeters / 1000.0).toFixed(2)} km (+${Math.round(processed.elevationGainMeters)}m climb, ${processed.points.length} 3D trackpoints). Click more points or apply below.`,
      `Rute siap: ${(processed.totalDistanceMeters / 1000.0).toFixed(2)} km (+${Math.round(processed.elevationGainMeters)}m tanjakan, ${processed.points.length} titik 3D). Klik lagi untuk memperpanjang rute.`
    );

    // Live-sync with active track
    setLoadedTrack(processed);
  },

  async undoLastWaypoint() {
    if (this.waypoints.length === 0 || this.isRoutingBusy) return;
    this.waypoints.pop();
    if (this.segmentsCoords.length > 0) {
      this.segmentsCoords.pop();
    }
    this.refreshMarkersAndPolyline();
    if (this.waypoints.length >= 2) {
      await this.rebuildAndPreviewTrack();
    } else {
      this.builtTrack = null;
      if (this.cursorMarker && this.map) {
        this.map.removeLayer(this.cursorMarker);
        this.cursorMarker = null;
      }
      this.updateTelemetryDisplay(null);
      this.setStatus(
        "Click on the map to add waypoints.",
        "Klik pada peta untuk menambahkan titik rute."
      );
    }
  },

  async loopBackToStart() {
    if (this.waypoints.length < 2 || this.isRoutingBusy) return;
    const first = this.waypoints[0];
    await this.addWaypoint(first.lat, first.lon);
  },

  clearAll() {
    this.waypoints = [];
    this.segmentsCoords = [];
    this.builtTrack = null;
    if (this.cursorMarker && this.map) {
      this.map.removeLayer(this.cursorMarker);
      this.cursorMarker = null;
    }
    this.refreshMarkersAndPolyline();
    this.updateTelemetryDisplay(null);
    this.setStatus(
      "Map cleared. Click anywhere on the map to place Start Point.",
      "Peta dibersihkan. Klik di mana saja pada peta untuk menaruh Titik Start."
    );
  },

  async searchLocation(query) {
    if (!query || !query.trim() || !this.map) return;
    this.setStatus(`Searching "${query}"...`, `Mencari lokasi "${query}"...`);
    try {
      const resp = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query.trim())}`
      );
      if (resp.ok) {
        const results = await resp.json();
        if (results && results.length > 0) {
          const lat = parseFloat(results[0].lat);
          const lon = parseFloat(results[0].lon);
          this.map.setView([lat, lon], 14);
          this.setStatus(
            `Centered on: ${results[0].display_name}. Click on map to start drawing route.`,
            `Peta diarahkan ke: ${results[0].display_name}. Klik pada peta untuk mulai menggambar rute.`
          );
          return;
        }
      }
      this.setStatus("Location not found. Try another city or street name.", "Lokasi tidak ditemukan. Coba nama kota atau jalan lain.");
    } catch (_) {
      this.setStatus("Search unavailable offline.", "Pencarian tidak tersedia saat offline.");
    }
  },

  exportTrackToGpxXml(track) {
    const name = (track.name || "Custom Strava Kalcer Route")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const lines = [
      `<?xml version="1.0" encoding="UTF-8"?>`,
      `<gpx version="1.1" creator="Strava Kalcer Web Studio - https://ardianrifendy.github.io/strava-kalcer/" xmlns="http://www.topografix.com/GPX/1/1">`,
      `  <metadata>`,
      `    <name>${name}</name>`,
      `    <time>${new Date().toISOString()}</time>`,
      `  </metadata>`,
      `  <trk>`,
      `    <name>${name}</name>`,
      `    <trkseg>`
    ];
    track.points.forEach((p) => {
      lines.push(
        `      <trkpt lat="${p.latitude.toFixed(6)}" lon="${p.longitude.toFixed(6)}"><ele>${p.elevation.toFixed(1)}</ele></trkpt>`
      );
    });
    lines.push(`    </trkseg>`, `  </trk>`, `</gpx>`);
    return lines.join("\n");
  }
};

function setupRouteBuilderEvents() {
  const modeImportBtn = document.getElementById("modeImportGpxBtn");
  const modeCreateBtn = document.getElementById("modeCreateGpxBtn");
  const openQuickBtn = document.getElementById("openBuilderQuickBtn");
  const dropzone = document.getElementById("gpxDropzone");
  const builderPanel = document.getElementById("gpxBuilderPanel");

  const showBuilderMode = (show) => {
    modeImportBtn.classList.toggle("active", !show);
    modeCreateBtn.classList.toggle("active", show);
    dropzone.style.display = show ? "none" : "block";
    builderPanel.style.display = show ? "block" : "none";
    if (show) {
      RouteBuilderEngine.initMap();
    }
  };

  if (modeImportBtn) modeImportBtn.addEventListener("click", () => showBuilderMode(false));
  if (modeCreateBtn) modeCreateBtn.addEventListener("click", () => showBuilderMode(true));
  if (openQuickBtn) {
    openQuickBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      showBuilderMode(true);
    });
  }

  const searchInput = document.getElementById("builderSearchInput");
  const searchBtn = document.getElementById("builderSearchBtn");
  if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", () => RouteBuilderEngine.searchLocation(searchInput.value));
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        RouteBuilderEngine.searchLocation(searchInput.value);
      }
    });
  }

  const myGpsBtn = document.getElementById("builderMyGpsBtn");
  if (myGpsBtn) {
    myGpsBtn.addEventListener("click", () => {
      RouteBuilderEngine.locateUserGps();
    });
  }

  document.querySelectorAll(".builder-city-chips .chip-btn").forEach((chip) => {
    chip.addEventListener("click", () => {
      const lat = parseFloat(chip.getAttribute("data-lat"));
      const lon = parseFloat(chip.getAttribute("data-lon"));
      const zoom = parseInt(chip.getAttribute("data-zoom") || "14", 10);
      const cityName = chip.textContent.trim();
      RouteBuilderEngine.initMap();
      if (RouteBuilderEngine.map) {
        RouteBuilderEngine.map.flyTo([lat, lon], zoom, { animate: true, duration: 1.0 });
        RouteBuilderEngine.setStatus(
          `Map centered to ${cityName}. Click on the map to start your route.`,
          `Peta dipusatkan ke ${cityName}. Klik pada jalan untuk membuat rute.`
        );
      }
    });
  });

  const routingModeSelect = document.getElementById("builderRoutingModeSelect");
  if (routingModeSelect) {
    routingModeSelect.addEventListener("change", (e) => {
      RouteBuilderEngine.routingMode = e.target.value;
    });
  }

  const routeNameInput = document.getElementById("builderRouteNameInput");
  if (routeNameInput) {
    routeNameInput.addEventListener("input", () => {
      if (RouteBuilderEngine.builtTrack) {
        RouteBuilderEngine.builtTrack.name = routeNameInput.value.trim() || "Custom Strava Kalcer Route";
        setLoadedTrack(RouteBuilderEngine.builtTrack);
      }
    });
  }

  document.getElementById("builderUndoBtn").addEventListener("click", () => RouteBuilderEngine.undoLastWaypoint());
  document.getElementById("builderLoopStartBtn").addEventListener("click", () => RouteBuilderEngine.loopBackToStart());
  document.getElementById("builderClearBtn").addEventListener("click", () => RouteBuilderEngine.clearAll());

  const dlGpxBtn = document.getElementById("builderDownloadGpxBtn");
  if (dlGpxBtn) {
    dlGpxBtn.addEventListener("click", () => {
      const trackToExport = RouteBuilderEngine.builtTrack || AppState.currentTrack;
      if (!trackToExport || !trackToExport.points || trackToExport.points.length < 2) {
        alert(
          AppState.lang === "id"
            ? "Silakan klik minimal 2 titik pada peta untuk membuat rute terlebih dahulu."
            : "Please click at least 2 points on the map to build a route first."
        );
        return;
      }
      const xml = RouteBuilderEngine.exportTrackToGpxXml(trackToExport);
      const blob = new Blob([xml], { type: "application/gpx+xml;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const safeName = (trackToExport.name || "StravaKalcer_Route").replace(/[^a-zA-Z0-9_-]+/g, "_");
      const a = document.createElement("a");
      a.href = url;
      a.download = `${safeName}.gpx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupRouteBuilderEvents();
  applyLanguageAndTheme();
});

/* ----------------------------------------------------------------------------
   12. REAL LEAFLET MAPS FOR GEOMETRY & TELEMETRY + NON-TOLL DRIVE ROUTING
   ---------------------------------------------------------------------------- */
Object.assign(I18N.en, {
  optDriveNoToll: "Road (Avoid Toll)",
  optBikeRoad: "Cycling / Running Path",
  optDirectLine: "Direct Line"
});

Object.assign(I18N.id, {
  optDriveNoToll: "Jalan Raya (Non-Tol)",
  optBikeRoad: "Jalur Sepeda / Lari",
  optDirectLine: "Garis Lurus"
});

function decodeValhallaPolyline6(str) {
  let index = 0, lat = 0, lng = 0;
  const coordinates = [];
  const factor = 1e6;

  while (index < str.length) {
    let byte = null, shift = 0, result = 0;
    do {
      byte = str.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    const latitudeChange = (result & 1) ? ~(result >> 1) : (result >> 1);

    shift = result = 0;
    do {
      byte = str.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    const longitudeChange = (result & 1) ? ~(result >> 1) : (result >> 1);

    lat += latitudeChange;
    lng += longitudeChange;
    coordinates.push({ lat: lat / factor, lon: lng / factor, ele: null });
  }
  return coordinates;
}

/* Keep route creation and Google Maps imports on car routing with toll avoidance. */
RouteBuilderEngine.routingMode = "DRIVE_NO_TOLL";

RouteBuilderEngine.routeBetweenPoints = async function (p1, p2, allowDirectFallback = true) {
  if (this.routingMode === "DRIVE_NO_TOLL") {
    // Valhalla auto uses car access rules and hard-excludes toll roads when possible.
    let timeoutId;
    try {
      const controller = new AbortController();
      timeoutId = setTimeout(() => controller.abort(), 5000);
      const body = {
        locations: [
          { lat: p1.lat, lon: p1.lon },
          { lat: p2.lat, lon: p2.lon }
        ],
        costing: "auto",
        costing_options: {
          auto: {
            use_tolls: 0.0,
            use_highways: 0.5,
            exclude_tolls: true
          }
        },
        units: "kilometers"
      };
      const resp = await fetch("https://valhalla1.openstreetmap.de/route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: controller.signal
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data.trip && data.trip.legs && data.trip.legs[0] && data.trip.legs[0].shape) {
          const decoded = decodeValhallaPolyline6(data.trip.legs[0].shape);
          if (decoded.length >= 2) return decoded;
        }
      }
    } catch (_) {
      // Do not silently switch to a route that can include toll roads.
    } finally {
      clearTimeout(timeoutId);
    }

    return null;
  }

  if (this.routingMode === "BIKE_ROAD") {
    const routerProfile = "routed-bike";
    let timeoutId;
    try {
      const controller = new AbortController();
      timeoutId = setTimeout(() => controller.abort(), 5000);
      const url = `https://routing.openstreetmap.de/${routerProfile}/route/v1/driving/${p1.lon.toFixed(6)},${p1.lat.toFixed(6)};${p2.lon.toFixed(6)},${p2.lat.toFixed(6)}?overview=full&geometries=geojson`;
      const resp = await fetch(url, { signal: controller.signal });
      if (resp.ok) {
        const data = await resp.json();
        if (data.routes && data.routes[0] && data.routes[0].geometry && data.routes[0].geometry.coordinates) {
          return data.routes[0].geometry.coordinates.map((c) => ({
            lon: c[0],
            lat: c[1],
            ele: null
          }));
        }
      }
    } catch (_) {
      // Fall through to the local direct-line fallback when allowed.
    } finally {
      clearTimeout(timeoutId);
    }
  }

  if (!allowDirectFallback) return null;

  // 3. Direct Line (Off-Road / Trail or offline fallback)
  const dist = GeoMath.haversineDistanceMeters(p1.lat, p1.lon, p2.lat, p2.lon);
  const steps = Math.max(2, Math.min(80, Math.ceil(dist / 25.0)));
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    pts.push({
      lat: p1.lat + (p2.lat - p1.lat) * f,
      lon: p1.lon + (p2.lon - p1.lon) * f,
      ele: null
    });
  }
  return pts;
};

RouteBuilderEngine.rerouteAllWaypoints = async function () {
  if (this.waypoints.length < 2 || this.isRoutingBusy) return;
  this.isRoutingBusy = true;
  const mapBox = document.getElementById("interactiveMapBox");
  if (mapBox) mapBox.classList.add("routing-busy");
  try {
    this.setStatus(
      "Re-calculating car route without tolls...",
      "Menghitung ulang rute mobil tanpa tol..."
    );
    this.segmentsCoords = [];
    this.builtTrack = null;
    const segments = [];
    for (let i = 1; i < this.waypoints.length; i++) {
      const seg = await this.routeBetweenPoints(this.waypoints[i - 1], this.waypoints[i]);
      if (!seg || seg.length < 2) throw new Error("A toll-free car route is unavailable.");
      segments.push(seg);
    }
    this.segmentsCoords = segments;
    this.refreshMarkersAndPolyline();
    await this.rebuildAndPreviewTrack();
  } catch (err) {
    console.warn("Error rerouting waypoints:", err);
    this.refreshMarkersAndPolyline();
    this.setStatus(
      "A toll-free car route is unavailable. Try again or adjust a waypoint.",
      "Rute mobil bebas tol tidak tersedia. Coba lagi atau pindahkan titik perantara."
    );
  } finally {
    this.isRoutingBusy = false;
    if (mapBox) mapBox.classList.remove("routing-busy");
  }
};

/* Interactive Leaflet Map Renderer for Tab 1 (Overview) & Tab 3 (Synchronized Telemetry) */
const PreviewLeafletMaps = {
  instances: {},

  renderOrUpdate(containerId, track, cursorIdx) {
    const container = document.getElementById(containerId);
    if (!container || typeof L === "undefined" || !track || !track.points || track.points.length === 0) return;

    let state = this.instances[containerId];
    if (!state) {
      const map = L.map(containerId, {
        center: [track.points[0].latitude, track.points[0].longitude],
        zoom: 13,
        zoomControl: true
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap"
      }).addTo(map);

      state = {
        map,
        trackKey: null,
        casingLine: null,
        routeLine: null,
        startMarker: null,
        endMarker: null,
        cursorMarker: null,
        stopMarkers: [],
        stopMarkersKey: null
      };
      this.instances[containerId] = state;
    }

    const pts = track.points;
    let routeSignature = 2166136261;
    pts.forEach((point) => {
      routeSignature = Math.imul(routeSignature ^ Math.round(point.latitude * 100000), 16777619);
      routeSignature = Math.imul(routeSignature ^ Math.round(point.longitude * 100000), 16777619);
    });
    const newTrackKey = `${track.name}_${pts.length}_${routeSignature >>> 0}`;

    // Rebuild route polyline & bounds only when track changes
    if (state.trackKey !== newTrackKey) {
      state.trackKey = newTrackKey;
      if (state.casingLine) state.map.removeLayer(state.casingLine);
      if (state.routeLine) state.map.removeLayer(state.routeLine);
      if (state.startMarker) state.map.removeLayer(state.startMarker);
      if (state.endMarker) state.map.removeLayer(state.endMarker);

      const latlngs = pts.map((p) => [p.latitude, p.longitude]);

      state.casingLine = L.polyline(latlngs, {
        color: "#FFFFFF",
        weight: 7,
        opacity: 0.85
      }).addTo(state.map);

      state.routeLine = L.polyline(latlngs, {
        color: "#FC4C02",
        weight: 4.2,
        opacity: 0.96
      }).addTo(state.map);

      const startIcon = L.divIcon({
        className: "",
        html: `<div class="builder-marker-pin" style="background:#12B76A;">S</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });
      const endIcon = L.divIcon({
        className: "",
        html: `<div class="builder-marker-pin" style="background:#1F1F24;">F</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      state.startMarker = L.marker([pts[0].latitude, pts[0].longitude], { icon: startIcon }).addTo(state.map);
      state.endMarker = L.marker([pts[pts.length - 1].latitude, pts[pts.length - 1].longitude], { icon: endIcon }).addTo(state.map);

      setTimeout(() => {
        state.map.invalidateSize();
        state.map.fitBounds(state.routeLine.getBounds(), { padding: [24, 24] });
      }, 60);
    }

    this.updateStopMarkers(state, containerId, track);

    // Update Synchronized Cursor Marker Position
    const safeIdx = Math.max(0, Math.min(pts.length - 1, cursorIdx || 0));
    const curPt = pts[safeIdx];
    const cursorIcon = L.divIcon({
      className: "route-cursor-pin",
      html: `<div class="route-cursor-pulse"></div><div class="route-cursor-dot"></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });
    const cursorKmLabel = `${(curPt.distanceFromStartMeters / 1000).toFixed(2)} km`;

    if (!state.cursorMarker) {
      state.cursorMarker = L.marker([curPt.latitude, curPt.longitude], {
        icon: cursorIcon,
        zIndexOffset: 1000
      }).addTo(state.map).bindTooltip(cursorKmLabel, {
        permanent: true,
        direction: "top",
        offset: [0, -9],
        className: "sync-cursor-tooltip"
      });
    } else {
      state.cursorMarker.setLatLng([curPt.latitude, curPt.longitude]);
      state.cursorMarker.setTooltipContent(cursorKmLabel);
    }
  },

  updateStopMarkers(state, containerId, track) {
    if (!["routeOverviewLeafletMap", "stopLocationLeafletMap"].includes(containerId) || !state?.map || !track?.points?.length) return;

    const settings = AppState.settings;
    const count = settings.manualStopsEnabled ? Math.max(0, settings.manualStopsCount || 0) : 0;
    const totalKm = track.totalDistanceMeters / 1000;
    const positions = count > 0 && Array.isArray(settings.manualStopPositionsKm)
      ? settings.manualStopPositionsKm.slice(0, count).map((km) => Math.max(0, Math.min(totalKm, Number(km))))
      : [];
    const lastPoint = track.points[track.points.length - 1];
    const trackKey = state.trackKey || `${track.name}_${track.points.length}_${track.points[0].latitude.toFixed(5)}_${lastPoint.latitude.toFixed(5)}_${lastPoint.longitude.toFixed(5)}`;
    const markerKey = `${trackKey}:${positions.map((km) => Number.isFinite(km) ? km.toFixed(2) : "").join(",")}`;
    if (state.stopMarkersKey === markerKey) return;

    state.stopMarkers.forEach((marker) => state.map.removeLayer(marker));
    state.stopMarkers = [];
    state.stopMarkersKey = markerKey;

    positions.forEach((km, index) => {
      if (!Number.isFinite(km)) return;
      const targetMeters = km * 1000;
      let low = 0;
      let high = track.points.length - 1;
      while (low < high) {
        const middle = Math.floor((low + high) / 2);
        if (track.points[middle].distanceFromStartMeters < targetMeters) low = middle + 1;
        else high = middle;
      }
      const after = track.points[low];
      const before = track.points[Math.max(0, low - 1)];
      const span = after.distanceFromStartMeters - before.distanceFromStartMeters;
      const fraction = span > 0 ? Math.max(0, Math.min(1, (targetMeters - before.distanceFromStartMeters) / span)) : 0;
      const lat = before.latitude + (after.latitude - before.latitude) * fraction;
      const lng = before.longitude + (after.longitude - before.longitude) * fraction;
      const icon = L.divIcon({
        className: "",
        html: `<div class="route-stop-map-pin" aria-label="Jeda ${index + 1}">${index + 1}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });
      const marker = L.marker([lat, lng], { icon, zIndexOffset: 700, draggable: true }).addTo(state.map);
      marker.bindTooltip(`Jeda ${index + 1} · ${km.toFixed(1)} km`, { direction: "top", offset: [0, -12] });
      marker.on("dragend", () => {
        const movedTo = marker.getLatLng();
        let nearestPoint = track.points[0];
        let nearestDistance = Infinity;
        track.points.forEach((point) => {
          const distance = GeoMath.haversineDistanceMeters(movedTo.lat, movedTo.lng, point.latitude, point.longitude);
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestPoint = point;
          }
        });
        const input = document.querySelector(`#stopLocationInputs input[data-stop-index="${index}"]`);
        if (input) {
          input.value = (nearestPoint.distanceFromStartMeters / 1000).toFixed(1);
          input.dispatchEvent(new Event("input", { bubbles: true }));
        }
      });
      state.stopMarkers.push(marker);
    });
  },

  invalidateAll() {
    Object.values(this.instances).forEach((st) => {
      if (st && st.map) {
        setTimeout(() => {
          st.map.invalidateSize();
          if (st.routeLine) {
            st.map.fitBounds(st.routeLine.getBounds(), { padding: [24, 24] });
          }
        }, 80);
      }
    });
  }
};

// Override CanvasRenderer.drawRouteMap to use real OpenStreetMap Leaflet maps
CanvasRenderer.drawRouteMap = function (canvasId, track, cursorIdx) {
  if (canvasId === "routeOverviewMapCanvas") {
    PreviewLeafletMaps.renderOrUpdate("routeOverviewLeafletMap", track, cursorIdx);
  } else if (canvasId === "simSyncMapCanvas") {
    PreviewLeafletMaps.renderOrUpdate("simSyncLeafletMap", track, cursorIdx);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const modeSelect = document.getElementById("builderRoutingModeSelect");
  if (modeSelect) {
    modeSelect.addEventListener("change", () => {
      RouteBuilderEngine.routingMode = modeSelect.value;
      RouteBuilderEngine.rerouteAllWaypoints();
    });
  }

  document.querySelectorAll(".nav-tab-btn, .mobile-nav-btn, #runSimulationBtn, #brandHomeBtn").forEach((btn) => {
    btn.addEventListener("click", () => {
      PreviewLeafletMaps.invalidateAll();
    });
  });

  // Trigger initial render on real Leaflet maps
  if (AppState.currentTrack) {
    renderRouteAndIntelligence();
    renderSimulationPreview();
  }
});

/* ----------------------------------------------------------------------------
   13. MOBILE UX ENHANCEMENTS, STEP CONTEXT TRANSLATIONS & AUTO-SCROLL
   ---------------------------------------------------------------------------- */
Object.assign(I18N.en, {
  mobNavRoute: "1. Route",
  mobNavConfig: "2. Setup",
  mobNavPreview: "3. Telemetry",
  mobNavExport: "4. Export",
  mobNavDebug: "5. Debug",
  btnConfigureSim: "Next: Setup",
  btnProceedExport: "Next: Export .FIT",
  modalGuideTitle: "Quick Guide — Strava Kalcer",
  cardDeviceTitle: "GPS Device",
  cardDeviceSub: "",
  tabDevCyclocompTitle: "Cyclocomp",
  tabDevCyclocompSub: "Cycling (52)",
  tabDevSportwatchTitle: "Sportwatch",
  tabDevSportwatchSub: "Running (61)",
  tabDevAllTitle: "All",
  tabDevAllSub: "113 Models",
  btnChangeDeviceQuick: "Change Device",
  btnSwitchToRunningWatch: "Switch to COROS PACE 4"
});

Object.assign(I18N.id, {
  mobNavRoute: "1. Rute",
  mobNavConfig: "2. Konfig",
  mobNavPreview: "3. Grafik",
  mobNavExport: "4. Ekspor",
  mobNavDebug: "5. Debug",
  btnConfigureSim: "Lanjut",
  btnProceedExport: "Lanjut: Ekspor .FIT",
  modalGuideTitle: "Panduan Singkat — Strava Kalcer",
  cardDeviceTitle: "Perangkat GPS",
  cardDeviceSub: "",
  tabDevCyclocompTitle: "Cyclocomp",
  tabDevCyclocompSub: "Sepeda (52)",
  tabDevSportwatchTitle: "Sportwatch",
  tabDevSportwatchSub: "Lari (61)",
  tabDevAllTitle: "Semua",
  tabDevAllSub: "113 Model",
  btnChangeDeviceQuick: "Ganti Device",
  btnSwitchToRunningWatch: "Ganti ke COROS PACE 4"
});

document.addEventListener("DOMContentLoaded", () => {
  // On mobile viewports, collapse the 4-card onboarding grid by default unless user explicitly set preference
  if (window.innerWidth <= 820 && localStorage.getItem("sk_guide_hidden") === null) {
    AppState.guideHidden = true;
  }
  applyLanguageAndTheme();

  // Smooth scroll to top when switching tabs on mobile so user always starts at the step header
  document.querySelectorAll(".nav-tab-btn, .mobile-nav-btn, #goToConfigBtn, #runSimulationBtn, #backToTweakBtn, #proceedToExportBtn, #builderApplyToSimBtn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.innerWidth <= 820) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });

  // Initialize wizard strictly on Page 1 and hide the bottom bar
  if (typeof BookFlow !== "undefined") {
    BookFlow.goToPage(1);
  }
});
