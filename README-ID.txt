FLIGHT 00: NO RETURN — PAKET PWA

ISI
- index.html: game utama
- manifest.webmanifest: identitas dan pengaturan instalasi PWA
- service-worker.js: cache app shell dan library Three.js
- icons/: ikon Android dan iOS
- vercel.json: header manifest dan service worker

DEPLOY KE VERCEL (cara mudah)
1. Ekstrak ZIP ini di komputer.
2. Buka https://vercel.com/new atau https://vercel.com/drop.
3. Upload folder hasil ekstrak (atau ZIP jika memakai Vercel Drop).
4. Untuk proyek HTML statis, pilih Framework Preset: Other; Build Command kosong; Output Directory: .
5. Deploy dan buka URL HTTPS hasil deploy.
6. Pastikan halaman utama tampil dan /manifest.webmanifest dapat dibuka.

PWA BUILDER
1. Buka https://www.pwabuilder.com/
2. Masukkan URL HTTPS Vercel yang sudah aktif.
3. Jalankan Start, periksa hasil validasi manifest dan service worker.
4. Untuk paket Android, pilih Android dan ikuti alur generate/signing di PWABuilder.
5. Untuk iOS App Store, paket PWABuilder memerlukan proses build/signing Apple; untuk sekadar ikon di layar utama tidak perlu App Store.

PASANG DI ANDROID
Buka URL Vercel di Chrome > menu ⋮ > Install app / Add to Home screen.

PASANG DI IPHONE
Buka URL Vercel di Safari > tombol Share > Add to Home Screen > Add.
Jika tersedia, biarkan opsi Open as Web App aktif.

CATATAN
- Website perlu HTTPS agar service worker aktif; Vercel menyediakan HTTPS.
- PWA bukan otomatis aplikasi App Store. Distribusi melalui App Store memerlukan proses Apple Developer, Xcode/build/signing, dan review Apple.
- Game memakai Three.js dari CDN. Service worker mencoba menyimpan library itu setelah pertama kali online. Font Google bersifat tambahan dan mungkin tidak tersedia saat offline.
- Paket ini menyiapkan PWA dan hosting; belum melakukan deploy ke akun Vercel atau submit ke toko aplikasi.

PEMBARUAN VISUAL v2
- Mengaktifkan 10 model karakter penumpang GLB yang berbeda dari aset yang sudah tertanam.
- Variasi skala, orientasi, dan warna material NPC diperluas.
- Emoji melayang di atas kepala dihapus; animasi ekspresi wajah tetap digunakan.
- Cache PWA dinaikkan ke v2 agar browser mengambil versi baru.

CATATAN ASET
Model GLB yang berbeda sudah tertanam di file game; pembaruan ini mengaktifkan lebih banyak variasinya. Ini bukan paket model eksternal baru yang diunduh.
