// Menu ponsel, kartu lipat, pilihan tanda, dan video. Dipakai halaman depan dan halaman artikel, yang hanya punya menunya.
const semua = (pilih) => [...document.querySelectorAll(pilih)];

// Menu ponsel menutup sesudah salah satu tautannya dipilih.
semua('.menu-hp a').forEach((a) => a.addEventListener('click', () => {
  a.closest('details').open = false;
}));

// Daftar tanda yang sedang terlipat ikut terbuka saat dituju.
semua('a[href="#tanda"]').forEach((a) => a.addEventListener('click', () => {
  document.querySelector('#tanda details').open = true;
}));

// Membuka satu kartu menutup kartu lain di atasnya. Gulirnya disesuaikan supaya baris yang diketuk tetap di tempat.
semua('.buka > summary').forEach((baris) => baris.addEventListener('click', () => {
  const y = baris.getBoundingClientRect().top;
  setTimeout(() => scrollBy(0, baris.getBoundingClientRect().top - y));
}));

// Tanda yang dipilih ikut tertulis di pesan WhatsApp.
const tanda = semua('.tanda');
const tautan = semua('.hasil .aksi, .apung');
const umum = tautan[0].href;
tanda.forEach((tombol) => tombol.addEventListener('click', () => {
  tombol.setAttribute('aria-pressed', tombol.getAttribute('aria-pressed') === 'false');
  const pilih = tanda
    .filter((t) => t.getAttribute('aria-pressed') === 'true')
    .map((t) => `- ${t.querySelector('span').firstChild.data.toLowerCase()}`);
  const n = pilih.length;
  document.querySelector('.hasil h3').textContent = n ? `${n} tanda dipilih` : 'Belum ada tanda yang dipilih';
  document.querySelector('.hasil .pil').textContent = n ? `Kirim ${n} tanda ini lewat WhatsApp` : 'Tanya lewat WhatsApp';
  const tambahan = n ? ` Yang sering saya lihat:\n${pilih.join('\n')}` : '';
  tautan.forEach((a) => {
    a.href = umum + encodeURIComponent(tambahan);
  });
}));

document.querySelector('.putar')?.addEventListener('click', (e) => {
  const video = document.querySelector('#video video');
  video.controls = true;
  video.play();
  video.focus();
  e.currentTarget.remove();
});
