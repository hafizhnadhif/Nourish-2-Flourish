# Nourish to Flourish (Netlify)
1. Buat kunci notifikasi: `npx web-push generate-vapid-keys`
2. Push folder ini ke GitHub, lalu di Netlify: Add new site > Import from Git.
3. Site settings > Environment variables, isi: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_EMAIL (emailmu).
4. Deploy ulang. Peringkat dan notifikasi aktif otomatis.
Android: notifikasi jalan langsung di Chrome. iPhone: buka di Safari, Bagikan > Tambah ke Layar Utama, buka dari ikonnya (iOS 16.4+).
Notifikasi dikirim tiap jam 07, 10, 12, 15, 19 sesuai zona waktu HP pengguna (fungsi terjadwal hanya jalan di deploy produksi).
