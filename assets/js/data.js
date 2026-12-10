// =====================================================================
//  DATA PORTOFOLIO — edit file ini saja untuk mengubah isi website
// =====================================================================
const PROFILE = {
  name: "Ryan Saputra",
  title: "GIS / GPS Specialist · Spatial Data Analyst",
  tagline:
    "15+ tahun membangun sistem GIS untuk perkebunan kelapa sawit — dari geodatabase, WebGIS, hingga dashboard untuk pengambilan keputusan manajemen.",
  location: "Bogor, Indonesia",
  email: "ryan.saputra23@gmail.com",
  phone: "", // opsional, mis. "+62 812-xxxx-xxxx" (kosongkan jika tidak ingin ditampilkan publik)
  linkedin: "", // opsional, mis. "https://www.linkedin.com/in/username"
  github: "", // opsional, mis. "https://github.com/username"
  cv: "", // opsional, mis. "assets/Ryan_Saputra_CV.pdf"
  photo: "assets/img/profile.jpg",
  summary:
    "Memiliki pengalaman di bidang GIS lebih dari 15 tahun di perusahaan perkebunan multinasional, NGO, dan konsultan. Kemampuan analisis data spasial maupun non-spasial yang divisualisasikan dalam sistem untuk memberi arahan kepada decision maker agar kebijakan dapat diambil cepat dan tepat berdasarkan data. Berkolaborasi efektif dalam lingkungan yang bergerak cepat, dan mahir mendorong digitalisasi proses bisnis GIS melalui prototipe yang telah dibuat.",
  stats: [
    { value: "15+", label: "Tahun pengalaman GIS" },
    { value: "60.000 Ha", label: "Area planted dipantau (13 PT)" },
    { value: "41 PT", label: "Data areal statement terintegrasi" },
    { value: "12", label: "Sertifikasi Esri & GIS" },
  ],
};

const SKILLS = [
  {
    group: "Esri ArcGIS Platform",
    items: [
      "ArcGIS (ArcMap)", "ArcGIS Pro", "ArcGIS Server", "ArcGIS Enterprise",
      "ArcGIS Online", "ArcGIS Dashboards", "ArcGIS Field Maps", "ArcGIS QuickCapture",
      "Branch Versioning", "Toolbox & Domain", "Model Builder",
    ],
  },
  {
    group: "Database & Programming",
    items: [
      "Python for ArcGIS (ArcPy)", "SDE (Spatial Database Engine)", "SQL Server",
      "PostgreSQL", "PostGIS", "GeoServer", "Relational Database",
    ],
  },
  {
    group: "Remote Sensing & Drone",
    items: [
      "Agisoft PhotoScan", "eCognition Oil Palm Application", "Trees Counting (SATC/ATC)",
      "Global Mapper", "SAS Planet", "Google Earth",
    ],
  },
  {
    group: "Field & GPS",
    items: [
      "GPS RTK & Stake-Out", "Trimble Catalyst", "GPS Pathfinder", "GPS MapEdit",
      "MapSource (Garmin)", "Avenza PDF Maps", "CarryMaps",
    ],
  },
  {
    group: "Analytics & Reporting",
    items: ["Tableau Desktop", "Microsoft Excel (Pivot Table)", "Microsoft Office"],
  },
];

const EXPERIENCE = [
  {
    role: "Assistant Manager GIS / GPS",
    company: "Agro Harapan Lestari (Goodhope Asia Holdings)",
    place: "Seruyan, Kalimantan Tengah",
    period: "02/2024 – Sekarang",
    points: [
      "Koordinasi GIS Assistant di 13 PT untuk pembuatan blok master (planted statement) sebagai acuan budget Departemen Agronomy.",
      "Rekonsiliasi data blok master dengan data JDE dan koordinasi dengan IT untuk Change Request pembaruan sistem JDE.",
      "Koordinasi pembuatan peta agronomi (Yield Analysis, Fertilizer, Harvesting Interval) dan rekap BAPP kontraktor.",
      "Support mapping untuk sertifikasi RSPO & ISPO bersama Departemen Sustainability.",
      "Membangun geodatabase sentral untuk data infrastruktur perkebunan (Fase 1).",
      "Analisis spasial & koordinasi lintas departemen untuk pengembangan lahan baru 3.000 Ha di Ketapang, Kalbar — integrasi data HGU/SK Kawasan Hutan (KLHK), HCV, drone, dan topografi.",
      "Membangun sistem pemantauan fire hotspot berbasis WebGIS (ArcGIS Online & NASA VIIRS) dalam radius 2,5 km dari batas area perusahaan.",
      "Membangun sistem terintegrasi pengambilan data pohon terinfeksi hama penyakit di areal replanting (QuickCapture + Dashboards).",
    ],
    achievements: [
      "Digitalisasi survei replanting dari manual (kompas, theodolite, tali sling) ke GPS RTK + model desain tanam (Stake-Out) — mengurangi error, man power, dan waktu kerja.",
      "Model desain tanam replanting SPH 143 (areal datar) & SPH 136 (Blok POME, PT Agro Indomas), terintegrasi dengan Trimble Catalyst & RTK.",
      "Solusi pemantauan spasial lintas departemen (Plantation, GIS, EHS) untuk deteksi dini hotspot & mitigasi Karhutla.",
    ],
  },
  {
    role: "Spatial Data Analyst & GIS Visualization",
    company: "PT SMART Tbk",
    place: "Jakarta",
    period: "03/2020 – 02/2024",
    points: [
      "Menggabungkan seluruh data areal statement GAR (41 PT, 133 kebun) menjadi single geodatabase; merancang skema RDBMS.",
      "Membuat relasi data vektor & tabular untuk dashboard ArcGIS Enterprise; membangun SDE untuk seluruh data vektor & raster divisi Plantation Monitoring & Planning.",
      "PIC Dashboard Areal Statement — dashboard areal statement pertama di divisi tersebut — termasuk pengelolaan data & user management.",
      "Dashboard klasifikasi lahan & land suitability class, trees counting, dan foto udara (drone).",
      "Membangun aplikasi field survey (Field Maps + ArcGIS Enterprise) untuk optimalisasi SPH per blok di areal replanting, termasuk implementasi di kebun (sync, reconcile & post, branch versioning).",
      "Digitalisasi & visualisasi infrastruktur kebun, drainase, TPH, pasar pikul, target produksi FFB, dan pekerjaan kontraktor (BAPP) untuk Top Management.",
    ],
  },
  {
    role: "Geo-Information Officer",
    company: "PT SMART Tbk",
    place: "Jakarta",
    period: "06/2017 – 03/2020",
    points: [
      "Digitalisasi dokumen legal (Ijin Lokasi, kadastral, HGU).",
      "Skema geodatabase & layout peta tematik untuk audit ISPO, RSPO, ISCC serta peta supply base.",
      "Standarisasi data areal statement seluruh unit Sinar Mas Group dan migrasi database GIS ke PostgreSQL/PostGIS.",
      "Otomatisasi geoprocessing dengan Model Builder; koordinasi dengan programmer front-end & back-end untuk pengembangan WebGIS.",
    ],
  },
  {
    role: "Aerial Photography Officer (UAV)",
    company: "PT SMART Tbk",
    place: "Jakarta",
    period: "10/2016 – 06/2017",
    points: [
      "Pengolahan foto udara resolusi tinggi dengan Agisoft PhotoScan (align, build mesh, orthomosaic, GCP) dan ekspor TIFF + DEM.",
      "Mengembangkan metode Seamline & T-Mark serta Semi-Automatic Trees Counting (SATC) dengan eCognition.",
      "QC Auto Trees Counting untuk mendapatkan SPH & rasio tanam; laporan dan peta tahun tanam.",
    ],
  },
  {
    role: "GIS Staff",
    company: "Wilmar International Plantation",
    place: "Jakarta",
    period: "07/2012 – 09/2013",
    points: [
      "Pengolahan data GPS navigasi & geodetic (MapSource, GPS MapEdit, Pathfinder).",
      "Analisis spasial claim kontraktor (land clearing, jalan, jembatan, gorong-gorong) sesuai SOP.",
      "Update basis data contract claim di SQL Server via ArcSDE; toolbox ArcGIS dengan Python script terjadwal.",
      "Zonasi titik quarry laterit untuk estimasi biaya angkut; peta PDF bergeoreferensi untuk Android & iOS.",
    ],
  },
];

const PROJECTS = [
  {
    title: "Dashboard Areal Statement",
    org: "PT SMART Tbk",
    img: "assets/img/01-dashboard-areal-statement.jpg",
    desc: "Integrasi dan visualisasi data areal statement serta infrastruktur perkebunan sebagai dasar keputusan manajemen yang cepat dan tepat berdasarkan data aktual di lapangan.",
    tags: ["ArcGIS Enterprise", "Dashboards", "SDE"],
  },
  {
    title: "Dashboard Land Suitability Classification",
    org: "PT SMART Tbk",
    img: "assets/img/02-dashboard-land-suitability.jpg",
    desc: "Dashboard klasifikasi kesesuaian lahan yang menampilkan tingkat kesesuaian suatu bidang lahan untuk perkebunan kelapa sawit (tipe tanah, tipe lahan, lereng, kelas S2/S3/N1/N2).",
    tags: ["ArcGIS Enterprise", "Land Suitability"],
  },
  {
    title: "Dashboard KPI Performance",
    org: "PT SMART Tbk",
    img: "assets/img/03-dashboard-kpi-performance.jpg",
    desc: "Dashboard kinerja KPI yang menampilkan pencapaian target produksi operasional.",
    tags: ["Dashboards", "Prototype of Concept"],
  },
  {
    title: "Fire Hotspot Monitoring",
    org: "Goodhope Asia Holdings",
    img: "assets/img/04-dashboard-fire-hotspot.jpg",
    desc: "Integrasi data NASA VIIRS ke operational dashboard untuk identifikasi awal hotspot, pemantauan per wilayah, serta mempercepat verifikasi dan pemadaman di lapangan.",
    tags: ["ArcGIS Online", "NASA VIIRS", "Karhutla"],
  },
  {
    title: "Summary Hotspot for Management",
    org: "Goodhope Asia Holdings",
    img: "assets/img/05-dashboard-summary-hotspot.jpg",
    desc: "Mempercepat waktu respons decision maker dalam memberi arahan ke tim lapangan, serta mendukung pengawasan area 60.000 Ha planted (13 PT) mendekati real-time.",
    tags: ["ArcGIS Online", "Executive Dashboard"],
  },
  {
    title: "Aplikasi Field Survey Hama Penyakit",
    org: "PT Agro Indomas",
    img: "assets/img/06-app-field-survey-hama.jpg",
    desc: "Aplikasi mobile Android untuk akuisisi data pokok yang terserang hama penyakit di areal replanting.",
    tags: ["QuickCapture", "Mobile", "Prototype of Concept"],
    portrait: true,
  },
  {
    title: "Dashboard Sebaran Hama Penyakit",
    org: "PT Agro Indomas",
    img: "assets/img/07-dashboard-sebaran-hama.jpg",
    desc: "Dashboard ringkasan data pokok terserang hama penyakit hasil field survey dari perangkat mobile Android.",
    tags: ["ArcGIS Online", "Dashboards", "Prototype of Concept"],
  },
];

const EDUCATION = [
  { degree: "Sarjana Sains (S.Si)", school: "Universitas Indonesia, Depok", year: "2010" },
];

const CERTIFICATIONS = [
  { year: 2021, name: "ArcGIS Pro Essential Workflow", by: "Esri Indonesia" },
  { year: 2021, name: "Creating and Editing Data with ArcGIS Pro", by: "Esri Indonesia" },
  { year: 2021, name: "Implementing Versioned Workflow in a Multiuser Geodatabase", by: "Esri Indonesia" },
  { year: 2021, name: "Configuring Branch Versioning", by: "Esri Indonesia" },
  { year: 2021, name: "Distributing Data Using Geodatabase Replication", by: "Esri Indonesia" },
  { year: 2022, name: "Field Data Collection and Management Using ArcGIS", by: "Esri Indonesia" },
  { year: 2022, name: "Sharing GIS Content Using ArcGIS", by: "Esri Indonesia" },
  { year: 2022, name: "Configuring Web Apps Using ArcGIS Web AppBuilder", by: "Esri Indonesia" },
  { year: 2022, name: "Get Started with ArcGIS Dashboards", by: "Esri Indonesia" },
  { year: 2022, name: "Location Analytics Using ArcGIS Insights", by: "Esri Indonesia" },
  { year: 2022, name: "Mini Course Spatial Data Science", by: "Geocourse.id" },
  { year: 2023, name: "Configure a Base Deployment", by: "Esri Indonesia" },
];
