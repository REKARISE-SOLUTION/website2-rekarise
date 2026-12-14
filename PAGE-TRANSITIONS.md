# Transisi halaman Rekarise

## UI galeri editorial

`src/components/WorkGallery.astro` memaparkan empat projek sebenar dengan pautan
ke halaman kes, label yang boleh dibaca dan fokus keyboard. Komponen dirender
oleh Astro tanpa hydration tambahan. Pada telefon, galeri boleh disapu secara
mendatar dengan scroll snap; setiap kad kekal sebagai pautan HTML biasa.
`src/styles/editorial.css` mengawal susun atur galeri, header minimal, tipografi,
kad servis dan panel hubungan ice grey. Warna UI lama turut diganti dalam
`site.css` dan favicon. Imej hasil kerja pelanggan mengekalkan warna asal.

Reka bentuk mengambil arah ruang kosong, galeri monokrom dan tipografi editorial
daripada imej rujukan pengguna, sambil menggunakan kandungan dan identiti Rekarise.

Pilihan A (tirai berjenama) menggunakan Astro ClientRouter dan Web Animations API.
Projek asal ialah Astro + React islands, sesuai untuk laman agensi dan portfolio.
Tiada dependency animasi tambahan. Motion sedia ada kekal untuk interaksi React.

## Fail integrasi

```text
src/components/PageTransition.astro   # Tirai dekoratif, dipersist merentas swap
src/lib/page-transition.ts           # Lifecycle loader, abort, reveal dan reduced motion
src/styles/page-transition.css      # Palet dan lapisan tirai
src/layouts/SiteLayout.astro          # Import CSS, komponen dan ClientRouter
```

Kod penuh berada dalam fail di atas. Untuk memindahkan perubahan ke checkout asal,
salin tiga fail baharu dan SiteLayout.astro; jangan ubah routing atau React islands.

## Jalankan

```sh
npm ci
npm run check
npm run build
npm run dev
```

## Tingkah laku

Router memuatkan destinasi dahulu. Loader kemudian menunggu tirai menutup skrin
selama 420ms sebelum DOM ditukar. `astro:after-swap` menetapkan skrol halaman biasa
ke atas semasa tirai masih tertutup. Hash destinasi dan Back/Forward menggunakan
pengurusan skrol Astro. BM/EN mengekalkan seksyen bacaan melalui kod layout asal.
`astro:page-load` membuka tirai selama 620ms, kemudian memperkenalkan sehingga empat
elemen intro yang terlihat dengan sela 65ms. Pautan seksyen halaman yang sama
terus berfungsi sebagai navigasi anchor.

Animasi hanya menggunakan transform dan opacity. Palet asas ialah obsidian
`#0b0d10`, ice grey `#e8edf0`, racing red `#c8102e`; 60/30/10 ialah panduan
komposisi visual, bukan kiraan piksel. Warna imej portfolio asal dikekalkan.

`prefers-reduced-motion` melangkau tirai dan reveal, termasuk apabila tetapan
berubah semasa navigasi. Abort membatalkan animasi dan melepaskan lapisan.
Browser tanpa View Transitions API menggunakan `fallback="swap"` Astro dengan
tirai Web Animations yang sama. Tanpa JavaScript, pautan HTML masih berfungsi.
Tiada manipulasi DOM React atau tambahan hydration state diperlukan.

## Semakan manual sebelum diterbitkan

- Dari portfolio yang telah diskrol, buka projek: tiada lompatan kelihatan dan
  halaman baharu bermula di atas.
- Cuba BM/EN, anchor servis/hubungi, Back/Forward dan menu mudah alih.
- Cuba klik pantas, rangkaian perlahan dan kegagalan navigasi; tirai mesti dilepaskan.
- Aktifkan reduced motion: tiada tirai, reveal atau smooth scroll.
- Semak keyboard, pembaca skrin, konsol hydration dan peranti mudah alih sebenar.
- Ukur frame rate dengan Performance panel. Sasaran 60fps memerlukan pengesahan
  pada peranti sasaran; ia tidak boleh dijamin melalui binaan sahaja.

Rujukan lifecycle: https://docs.astro.build/en/guides/view-transitions/
