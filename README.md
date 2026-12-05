# NextGen Pelajar Esports - Web Turnamen

Pratinjau offline: buka public/index.html di browser (mode demo, password admin123, data hanya di browser).

## Pasang di Netlify (gratis)
1. Upload folder ini ke repo GitHub (private tidak apa-apa).
2. Netlify > Add new site > Import from Git > pilih repo (publish dir dan functions sudah diatur di netlify.toml).
3. Site configuration > Environment variables, tambahkan:
   - ADMIN_PASSWORD = password admin Anda (buat yang kuat)
   - AUTH_SECRET = teks acak panjang
4. Deploy ulang. Bagikan alamat *.netlify.app ke peserta.

Data bagan disimpan di Netlify Blobs (server), jadi semua pengunjung melihat data yang sama. Hanya yang login dengan ADMIN_PASSWORD yang bisa mengubahnya; ganti password lewat environment variable lalu deploy ulang.
