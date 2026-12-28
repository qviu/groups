# groups.id

Landing page untuk groups.id, domain berbagi yang memakai layanan FreeDNS (afraid.org). Situs statis, tanpa proses build, ditayangkan dengan GitHub Pages dari cabang `main`.

- `index.html`: isi halaman dan ilustrasi meja belajar
- `en/index.html`: versi bahasa Inggris dengan warna hijau daun; ubah bersama versi Indonesia
- `ketentuan/index.html`: terjemahan tidak resmi AUP FreeDNS; cocokkan dengan teks asli jika FreeDNS mengubahnya
- `aset/gaya.css`: tampilan, termasuk warna mode terang dan gelap
- `aset/situs.js`: cek nama lewat DNS dan isian formulir FreeDNS (tambah tujuan baru di `TUJUAN`; teks dua bahasa lewat `t(id, en)`)
- `404.html`: halaman tidak ditemukan

Setelah mengubah CSS atau JS, naikkan angka `?v=N` di `index.html`, `en/index.html`, `ketentuan/index.html`, dan `404.html`.

## Alamat

Situs ini tetap di https://qviu.com/groups/. `groups.id` dan `www.groups.id` dialihkan ke sana lewat menu Web Forward di FreeDNS, jadi repositori ini tidak memakai berkas `CNAME`.

Jangan memverifikasi groups.id di pengaturan Pages akun GitHub. Verifikasi membuat subdomain langsung hanya bisa dipakai oleh akun itu, sehingga pengguna groups.id lain tidak bisa memakai GitHub Pages.
