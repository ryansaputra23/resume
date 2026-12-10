# 🌴 Ryan Saputra — GIS / GPS Portfolio

Website portofolio pribadi **Ryan Saputra**, GIS / GPS Specialist & Spatial Data Analyst dengan 15+ tahun pengalaman di perkebunan kelapa sawit (Goodhope Asia Holdings, PT SMART Tbk, Wilmar International).

**🔗 Live:** `https://<username>.github.io/` *(ganti setelah deploy)*

## Isi Website
- **Tentang**: ringkasan profil & pendidikan
- **Portofolio**: 7 proyek dashboard & aplikasi GIS (klik gambar untuk memperbesar)
- **Pengalaman**: timeline karier 2012 sampai sekarang
- **Keahlian**: ArcGIS Platform, database spasial, remote sensing, GPS
- **Sertifikasi**: 12 sertifikasi Esri Indonesia & Geocourse.id
- **Kontak**

## Struktur Folder
```
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/data.js      ← SEMUA ISI WEBSITE ADA DI SINI (edit file ini saja)
    ├── js/main.js
    └── img/            ← foto profil & screenshot dashboard
```

## Cara Upload ke GitHub Pages

### Opsi A: lewat browser (tanpa install apa pun)
1. Login ke GitHub, lalu klik **New repository**.
2. Beri nama repository **`<username>.github.io`** (ganti `<username>` dengan username GitHub kamu), set ke **Public**, lalu klik **Create repository**.
3. Klik **uploading an existing file**, lalu drag **semua isi** folder ini (`index.html`, `README.md`, folder `assets`). Klik **Commit changes**.
4. Buka **Settings → Pages**, di bagian *Source* pilih **Deploy from a branch**, lalu branch **main** / **(root)** dan klik **Save**.
5. Tunggu 1–2 menit, lalu website bisa dibuka di `https://<username>.github.io/`.

### Opsi B: lewat Git (command line)
```bash
cd portfolio
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<username>/<username>.github.io.git
git push -u origin main
```
Lalu aktifkan GitHub Pages seperti langkah 4 di atas.

## Cara Edit Konten
Buka `assets/js/data.js`, lalu ubah teks sesuai kebutuhan:
- `PROFILE`: nama, jabatan, email, link LinkedIn/GitHub, nomor WA (opsional)
- `PROJECTS`: tambah atau hapus proyek (taruh gambarnya di `assets/img/`)
- `EXPERIENCE`, `SKILLS`, `CERTIFICATIONS`, `EDUCATION`

Ingin tombol **Download CV**? Taruh file PDF di `assets/`, lalu isi `cv: "assets/nama-file.pdf"`.

## Preview di Komputer
Cukup double-click `index.html`, atau jalankan:
```bash
python -m http.server 8000
# buka http://localhost:8000
```

## Teknologi
HTML5 · CSS3 · Vanilla JavaScript, tanpa framework dan tanpa build step.

---
© Ryan Saputra
