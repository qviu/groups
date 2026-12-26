# groups.id

Landing page untuk groups.id, domain berbagi yang memakai layanan FreeDNS (afraid.org). Situs statis, tanpa proses build, ditayangkan dengan GitHub Pages dari cabang `main`.

- `index.html`: isi halaman dan ilustrasi gapura
- `aset/gaya.css`: tampilan, termasuk warna mode terang dan gelap
- `aset/situs.js`: cek nama lewat DNS dan isian formulir FreeDNS (tambah tujuan baru di `TUJUAN`)
- `404.html`: halaman tidak ditemukan
- `CNAME`: domain untuk GitHub Pages, jangan dihapus

Setelah mengubah CSS atau JS, naikkan angka `?v=N` di `index.html` dan `404.html`.

## DNS di FreeDNS

| Type | Subdomain | Destination |
| --- | --- | --- |
| A | (kosong) | 185.199.108.153 |
| A | (kosong) | 185.199.109.153 |
| A | (kosong) | 185.199.110.153 |
| A | (kosong) | 185.199.111.153 |
| CNAME | www | qviu.github.io |

Jangan memverifikasi groups.id di pengaturan Pages akun GitHub. Verifikasi membuat subdomain langsung hanya bisa dipakai oleh akun itu, sehingga pengguna groups.id lain tidak bisa memakai GitHub Pages.
