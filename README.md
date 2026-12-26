# Salam Automobile – Website

Website rasmi Salam Automobile (Muhammad Nabil Ahnaf, Authorised Sales Advisor Proton & Perodua).

**Kandungan website**
- Hero dengan gambar founder (berbingkai) dan nama di bawah gambar
- Galeri serahan kunci pelanggan (no. plate dikaburkan, tiada nama pelanggan)
- Kalkulator loan: pilih jenama → model (gambar kereta keluar) → varian
  - Harga On The Road Without Insurance, With Insurance, dan Road Tax setahun
  - Deposit ikut **%** atau **RM**
  - Kadar faedah **tetap (fixed)**, tempoh 5–9 tahun, NCD 0–55%
  - Kiraan sama seperti Excel "Live Calculator" (rebat ditolak, faedah tetap × tempoh)
- Anggaran insurans & cukai jalan tahunan (premium asas, diskaun NCD, roadtax)
- Borang leads → terus masuk Google Sheet **SALAM AUTOMOBILE – DATABASE**
- Halaman **Admin** (`admin.html`) untuk ubah harga, kadar, rebat, roadtax, no. WhatsApp, gambar delivery dan lihat leads

## Struktur fail

```
index.html               Website (semua window: Utama, Perbezaan, Kira, Gaji, Delivery, Semak)
kalkulator.html          Pautan lama, terus ke index.html#kira
delivery.html            Pautan lama, terus ke index.html#delivery
admin.html               Halaman Admin (guna style.css, admin.js, data.js, settings.js)
assets/css/laman.css     Reka bentuk website
assets/js/laman.js       Window, kiraan, borang, WhatsApp
assets/js/pameran.js     Showroom 3D (three.js dalam assets/vendor)
assets/js/bahasa.js      Terjemahan English
assets/js/spek.js        Spek, warna dan harga sandaran setiap varian
assets/car, spek, delivery, img   Gambar
apps-script/Code.gs      Kod Google Apps Script (penghubung Google Sheet)
```

## Langkah 1 – Hidupkan website (GitHub Pages, percuma)

Website dihoskan percuma di GitHub Pages (organization `salamautomobile`, repo `salamautomobile.github.io`, branch **main**, folder **/ (root)**).

- Website: https://SalamAutomobile.github.io
- Kalkulator Loan: https://SalamAutomobile.github.io/kalkulator.html
- Delivery: https://SalamAutomobile.github.io/delivery.html
- Versi English: https://SalamAutomobile.github.io/?lang=en
- Admin: https://SalamAutomobile.github.io/admin.html

Setiap perubahan yang digabungkan ke `main` akan naik ke website dalam 1–2 minit.

## Langkah 2 – Sambung ke Google Sheet (untuk leads & Admin)

Buat sekali sahaja, lebih mudah guna komputer.

1. Buka Google Sheet **SALAM AUTOMOBILE – DATABASE**.
   Tab **Leads Website** dan **Config Website** telah disediakan.
2. Menu **Extensions → Apps Script**.
3. Padam semua kod dalam `Code.gs`, kemudian tampal isi fail [`apps-script/Code.gs`](apps-script/Code.gs).
4. Pada baris `const ADMIN_PASSWORD = 'TUKAR-PASSWORD-INI';` tukar kepada password Admin anda (minimum 8 aksara). Tekan **Save** (ikon disket).
5. Pilih fungsi **setup** di toolbar → tekan **Run** → **Review permissions** → pilih akaun Google → **Advanced → Go to project (unsafe) → Allow**.
   (Amaran "unsafe" ini biasa untuk skrip sendiri.)
6. **Deploy → New deployment** → ikon gear → **Web app**:
   - *Execute as*: **Me**
   - *Who has access*: **Anyone**
   - Tekan **Deploy** dan salin **Web app URL** (berakhir dengan `/exec`).
7. Buka [`assets/js/settings.js`](assets/js/settings.js) dan tampal URL tersebut:
   ```js
   window.SALAM_SETTINGS = { appsScriptUrl: "https://script.google.com/macros/s/XXXX/exec" };
   ```
   Commit perubahan. (Atau hantar URL kepada pembangun untuk dimasukkan.)

Siap. Mulai sekarang:
- Setiap borang yang diisi masuk ke tab **Leads Website** (status "Lead baru", dropdown status, link WhatsApp terus) **dan** tab **Live** (Sumber Lead: Website) supaya ikut kiraan tab Ringkasan.
- Setiap lead baru juga dihantar sebagai emel ke akaun Google yang deploy skrip (boleh tutup dengan `NOTIFY_BY_EMAIL = false`).

> Jika anda ubah kod Apps Script kemudian: **Deploy → Manage deployments → Edit (pensel) → Version: New version → Deploy**. URL kekal sama.

## Langkah 3 – Guna Admin

1. Buka `.../admin.html` → masukkan password Admin.
2. **Harga Kereta**: ubah harga OTR tanpa insurans, insurans (premium asas), kadar faedah tetap, rebat, roadtax; tambah/padam varian atau model; sembunyikan model.
3. **Tetapan**: no. WhatsApp (untuk semua butang "Hubungi Kami"), TikTok, deposit & tempoh asal.
4. **Gambar Delivery**: tambah gambar → lukis kotak pada no. plate untuk dikaburkan → upload (disimpan dalam Google Drive folder "Salam Automobile – Gambar Website").
5. **Leads**: senarai 100 leads terkini + butang buka Google Sheet.
6. Tekan **Simpan & terbitkan**. Website terus guna data baharu (disimpan dalam tab *Config Website*).

## Nota data

- Harga, insurans dan roadtax ikut pricelist Proton, Proton e.MAS 2026 dan Perodua (26 Nov 2026).
- Harga OTR termasuk insurans = OTR tanpa insurans + anggaran insurans. Rebat tidak ditolak dalam kalkulator.
- Roadtax EV ikut pricelist e.MAS: e.MAS 5 Prime RM30, e.MAS 5 Premium RM60, e.MAS 7 RM180, e.MAS 7 PHEV RM120.
- Proton S70 1.5T RS: Premium RS RM80,800 + insurans RM2,620; Sportline RS RM84,800 + insurans RM2,730; roadtax RM90. Perodua QV-E disembunyikan (tiada harga).
