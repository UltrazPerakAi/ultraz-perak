# ULTRAZ PERAK OFFICIAL — Landing Page

Laman statik HTML/CSS/JavaScript dengan visual yang dipotong daripada poster asal. Tiada npm, pangkalan data, login atau sistem pembayaran. Borang hanya menyediakan pertanyaan WhatsApp untuk pelanggan semak dan hantar sendiri.

## Semak sebelum publish
- Nombor 011-4966 5580 diambil daripada brief terdahulu. Sahkan nombor ini masih nombor rasmi. Tukar `WHATSAPP` dalam `public/app.js` serta nombor dan pautan fallback dalam `public/index.html` jika perlu.
- Semak jenis produk, ketersediaan, terma, harga dan hak menggunakan visual. Gambar produk ialah konsep poster, bukan bukti portfolio sebenar.
- Bahagian promosi tidak menyatakan harga tanpa pengesahan; testimoni tidak direka. Gantikan dengan maklumat sah apabila tersedia.

## Preview
Buka `public/index.html` dalam browser selepas extract ZIP, atau jalankan dari folder repository:

```sh
python3 -m http.server 8000 --directory public
```
Buka http://localhost:8000 .

## GitHub
1. Cipta repository `ultraz-perak` di https://github.com/new (private jika mahu). Jangan tambah README automatik jika menggunakan git push di bawah.
2. Upload **kandungan** folder projek (README.md, AGENTS.md, public/) ke root repository. Pilih Commit changes ke main. Alternatif terminal dari folder projek:

```sh
git init -b main
git add .
git commit -m "Launch Ultraz Perak landing page"
git remote add origin https://github.com/USERNAME/ultraz-perak.git
git push -u origin main
```
Gantikan USERNAME. Log masuk/beri akses GitHub apabila diminta.

## Codex
Buka projek lokal dalam Codex atau sambungkan repository melalui pilihan GitHub yang tersedia. Rujuk AGENTS.md. Minta Codex semak responsive, navigation, semua kategori dan URL WhatsApp; kemudian commit/PR dan merge selepas menyemak perubahan.

## Publish online (Cloudflare Pages)
GitHub digunakan untuk version control; GitHub Pages mempunyai had penggunaan untuk website perniagaan. Untuk landing page tempahan ini, gunakan hosting komersial yang sesuai seperti Cloudflare Pages (tertakluk terma dan had pelan).
1. Buka https://dash.cloudflare.com/ dan log masuk.
2. Workers & Pages > Create application > laluan Pages > Import an existing Git repository.
3. Benarkan akses GitHub, pilih `ultraz-perak`.
4. Production branch: `main`; Framework preset: None; Build command: kosong (atau `exit 0` jika diperlukan); Build output directory: `public`.
5. Deploy. Gunakan URL `.pages.dev` yang dipaparkan oleh Cloudflare. Nama sebenar bergantung pada ketersediaan. Jika perlu, Custom domains untuk domain sendiri.
6. Semak URL produksi pada desktop dan telefon. Cuba semua butang, menu dan borang hingga skrin WhatsApp (jangan hantar mesej ujian tanpa sebab). Setiap push ke main akan mencetuskan deployment apabila integrasi aktif.

Rujukan: https://developers.cloudflare.com/pages/framework-guides/deploy-anything/ dan https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## Edit kandungan
- `public/index.html` — header, hero, promosi, galeri, FAQ dan footer.
- `public/style.css` — tema, warna dan responsive layout.
- `public/app.js` — kategori, produk, menu, borang dan nombor WhatsApp.
- `public/assets/` — visual WebP.

## Semakan pembangunan
JavaScript syntax diperiksa dengan Node. Versi preview standalone diuji dalam Chromium: 5 kad, penapis, auto-pilih kategori, kesahan borang, menu mudah alih dan tiada horizontal overflow pada 390px. Penghantaran sebenar WhatsApp dan deployment awam belum disahkan.
