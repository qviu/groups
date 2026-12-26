{
const DOMAIN = 'groups.id';
const EN = document.documentElement.lang === 'en';
const t = (id, en) => EN ? en : id; // teks menurut bahasa halaman
const CONTOH = t('kelompok-3', 'study-group');
const $ = id => document.getElementById(id);
const REGISTRI = $('buka').href;
const nama = $('nama'), hasil = $('hasil'), papan = $('papan'), tujuan = $('tujuan');

// "Kelompok 3 TI" -> "kelompok-3-ti"; hanya a-z, 0-9, dan tanda hubung
const rapikan = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/\.groups\.id\s*$/, '').replace(/[\s_.]+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-{2,}/g, '-').replace(/^-/, '');
const pilihan = () => rapikan(nama.value).slice(0, 63).replace(/-$/, '');

// Spiral buku dan tombol kalkulator
$('spirals').innerHTML = Array.from({ length: 13 }, (_, i) => `<use href="#spiral" x="${324 + i * 46}" y="38"/>`).join('');
$('tombol').innerHTML = Array.from({ length: 16 }, (_, i) => `<rect x="${16 + i % 4 * 28}" y="${80 + (i >> 2) * 35}" width="22" height="25" rx="5" fill="${i === 15 ? 'var(--kuning)' : i % 4 === 3 ? 'var(--pink)' : '#e6eaf6'}"/>`).join('');

// Nama di buku catatan, dengan coretan stabilo selebar tulisannya
function tulisPapan() {
  papan.textContent = pilihan() || CONTOH;
  papan.setAttribute('font-size', 120);
  let lebar = papan.getComputedTextLength();
  if (lebar > 540) { papan.setAttribute('font-size', 120 * 540 / lebar); lebar = 540; }
  const k = 600 - lebar / 2 - 20, n = 600 + lebar / 2 + 20;
  $('stabilo').setAttribute('d', `M${k} 163L${n - 6} 154l8 15-6 12 5 16-7 15L${k + 5} 220l-8-14 6-13-7-14z`);
}

// Tujuan yang didukung. Tambah pilihan baru cukup di sini.
const TUJUAN = [
  { id: 'github', nama: 'GitHub Pages', tipe: 'CNAME', label: t('Alamat GitHub Pages', 'GitHub Pages address'), contoh: t('namakamu', 'yourname') + '.github.io',
    sah: v => /^[a-z0-9-]+\.github\.io$/.test(v), galat: t('Isi dengan namakamu.github.io, tanpa nama repositori.', 'Enter yourname.github.io, without the repository name.'),
    lanjut: a => t(`Setelah itu, buka Settings → Pages di repositorimu dan isi Custom domain dengan ${a}.`, `Then open Settings → Pages in your repository and set Custom domain to ${a}.`) },
  { id: 'cloudflare', nama: 'Cloudflare Pages', tipe: 'CNAME', label: t('Alamat Cloudflare Pages', 'Cloudflare Pages address'), contoh: t('proyekmu', 'yourproject') + '.pages.dev',
    sah: v => /^([a-z0-9-]+\.)+pages\.dev$/.test(v), galat: t('Isi dengan alamat yang berakhiran .pages.dev.', 'Enter an address that ends in .pages.dev.'),
    lanjut: a => t(`Tambahkan juga ${a} di menu Custom domains pada proyekmu.`, `Also add ${a} under Custom domains in your project.`) },
  { id: 'netlify', nama: 'Netlify', tipe: 'CNAME', label: t('Alamat Netlify', 'Netlify address'), contoh: t('situsmu', 'yoursite') + '.netlify.app',
    sah: v => /^[a-z0-9-]+\.netlify\.app$/.test(v), galat: t('Isi dengan alamat yang berakhiran .netlify.app.', 'Enter an address that ends in .netlify.app.'),
    lanjut: a => t(`Tambahkan juga ${a} di menu Domain management pada proyekmu.`, `Also add ${a} under Domain management in your project.`) },
  { id: 'server', nama: t('Hosting atau VPS', 'Web host or VPS'), tipe: 'A', label: t('Alamat IP server', 'Server IP address'), contoh: '203.0.113.10',
    sah: v => /^(\d{1,3}\.){3}\d{1,3}$/.test(v) && v.split('.').every(n => +n < 256), galat: t('Isi dengan alamat IPv4, misalnya 203.0.113.10.', 'Enter an IPv4 address, such as 203.0.113.10.'),
    lanjut: a => t(`Setelah itu, tambahkan ${a} sebagai domain di cPanel atau server web-mu.`, `Then add ${a} as a domain in cPanel or on your web server.`) },
];
let aktif = TUJUAN[0];
const isi = {}, SALIN = t('Salin', 'Copy');

$('pilih').innerHTML = TUJUAN.map(x => `<button type="button" id="ke-${x.id}">${x.nama}</button>`).join('');

function tulisForm() {
  const n = pilihan() || CONTOH, v = tujuan.value.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  isi[aktif.id] = tujuan.value;
  for (const x of TUJUAN) $('ke-' + x.id).setAttribute('aria-pressed', x === aktif);
  $('label-tujuan').textContent = aktif.label;
  tujuan.placeholder = aktif.contoh;
  const salah = v && !aktif.sah(v);
  $('galat').textContent = salah ? aktif.galat : '';
  $('form').replaceChildren(...[['Type', aktif.tipe], ['Subdomain', n], ['Domain', DOMAIN], ['Destination', v && !salah ? v : aktif.contoh]].map(([k, w]) => {
    const d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = k; dd.textContent = w; d.append(dt, dd);
    if (k === 'Subdomain' || k === 'Destination') {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = SALIN; b.setAttribute('aria-label', SALIN + ' ' + k);
      b.onclick = () => navigator.clipboard.writeText(w).then(() => b.textContent = t('Tersalin', 'Copied'), () => b.textContent = t('Gagal', 'Failed'))
        .then(() => setTimeout(() => b.textContent = SALIN, 1800));
      d.append(b);
    }
    return d;
  }));
  $('lanjut').textContent = aktif.lanjut(n + '.' + DOMAIN);
}

function pesan(teks, tautan, url) {
  hasil.textContent = teks;
  if (tautan) { const a = document.createElement('a'); a.href = url; a.textContent = tautan; hasil.append(' ', a); }
}

// Status 3 = NXDOMAIN: nama itu belum punya catatan DNS apa pun
const tanyaDNS = async n => {
  const r = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(n + '.' + DOMAIN)}&type=A`, { signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(r.status);
  const j = await r.json();
  if (j.Status !== 0 && j.Status !== 3) throw new Error('DNS ' + j.Status);
  return j.Status === 0;
};

const SIAPKAN = t('Siapkan isiannya', 'Prepare the form');
let giliran = 0;
$('cek').addEventListener('submit', async e => {
  e.preventDefault();
  const n = pilihan(), g = ++giliran;
  if (!n) { pesan(t('Ketik dulu nama grupnya.', 'Type a group name first.')); nama.focus(); return; }
  nama.value = n;
  pesan(t('Mengecek ', 'Checking ') + n + '.' + DOMAIN + '…');
  try {
    // Nama acak ikut dicek: jika ia juga ada, domain memakai wildcard dan hasilnya tidak bermakna
    const [ada, acak] = await Promise.all([tanyaDNS(n), tanyaDNS('cek-' + Math.random().toString(36).slice(2, 14))]);
    if (g !== giliran) return;
    if (acak) pesan(t(`Status ${n}.${DOMAIN} belum bisa dipastikan dari sini.`, `We can’t tell from here whether ${n}.${DOMAIN} is free.`), t('Cek di FreeDNS', 'Check on FreeDNS'), REGISTRI);
    else if (ada) pesan(t(`${n}.${DOMAIN} sudah dipakai. Coba tambahkan jurusan, angkatan, atau nama sekolah.`, `${n}.${DOMAIN} is taken. Try adding your major, class year, or school name.`));
    else pesan(t(`${n}.${DOMAIN} tampaknya masih kosong. Kepastiannya saat kamu menyimpannya di FreeDNS.`, `${n}.${DOMAIN} looks free. You’ll know for sure when you save it on FreeDNS.`), SIAPKAN, '#cara');
  } catch {
    if (g === giliran) pesan(t('Pengecekan sedang tidak bisa dilakukan. FreeDNS akan memberi tahu jika nama itu sudah dipakai.', 'The check isn’t available right now. FreeDNS will tell you if the name is taken.'), SIAPKAN, '#cara');
  }
});

const PETUNJUK = hasil.textContent;
nama.addEventListener('input', () => {
  giliran++;
  const r = rapikan(nama.value);
  if (r !== nama.value) { const p = rapikan(nama.value.slice(0, nama.selectionStart)).length; nama.value = r; nama.setSelectionRange(p, p); }
  pesan(PETUNJUK);
  tulisPapan(); tulisForm();
});
tujuan.addEventListener('input', tulisForm);
$('pilih').addEventListener('click', e => {
  const x = TUJUAN.find(x => 'ke-' + x.id === e.target.id);
  if (!x) return;
  aktif = x; tujuan.value = isi[x.id] || ''; tulisForm();
});
tulisPapan(); tulisForm();
document.fonts?.ready.then(tulisPapan);
}
