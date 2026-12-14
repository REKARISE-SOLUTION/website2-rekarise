# Rekarise Solution

Laman syarikat dan portfolio dwibahasa. Astro menjana halaman statik. React dan Motion mengendalikan penapis projek, pandangan jersi dan animasi angka dalam koleksi jemputan.

## Pembangunan tempatan

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

Versi Inggeris dibuka secara lalai di `/` dan versi Bahasa Melayu di `/ms/`. Pautan lama `/en/` masih boleh dibuka. Output binaan untuk hos statik berada dalam `dist/`.

Salin `.env.example` ke `.env` dan isikan `PUBLIC_WHATSAPP_NUMBER` dengan nombor perniagaan dalam format antarabangsa apabila sudah disahkan. Konfigurasi diperlukan semasa binaan untuk menjana pautan WhatsApp. Instagram, Threads dan e-mel tersedia dalam kedua-dua bahasa. Sunting kandungan servis, projek dan pautan sosial di `src/lib/site.ts`.

Ruang pertanyaan menyediakan mesej pelanggan daripada pilihan servis dan butiran projek. Laman menyalin mesej untuk ditampal ke DM Instagram. Pelanggan menghantar mesej itu sendiri. Jika nombor WhatsApp dikonfigurasi, mesej boleh dibuka terus dalam ruangan perbualan WhatsApp.

## Visual portfolio

Helaian reka bentuk jersi dan mockup kad bisnes berasal daripada bahan Rekarise yang dilampirkan. `src/jersey-hero.png` ialah visual konsep yang dihasilkan dengan alat ImageGen terbina dalam.

<details><summary>Prompt visual utama</summary>

```text
Use case: sketch-to-render. Asset type: website portfolio hero for Rekarise Solution, large edge-to-edge photograph. Recent attachment 1 is the only design reference: orange and black number 10 custom sports jersey with tonal geometric repeating block pattern across lower torso, black side/shoulder panels and a tiny stitched pair of crest details. Ignore attachment 2 (business card). Create a single photorealistic landscape 3:2 studio product shot, a floating short sleeve jersey facing the camera in a slight dramatic three-quarter angle, upper chest to hem all visible, front number text “10” exactly white in double-outline athletic type. Preserve distinctive orange and black color and geometric lower pattern, quiet crest markings, no invented words, no sponsor graphics. Center garment at x=55%, occupy about 64% of frame width and 82% height. Background seamless desaturated deep pine-black gradient with olive soft rim light and faint atmospheric spot on one side. Fabric meshes and seams visible, orange dimensional directional light, elevated sportswear campaign, authentic garment physical folds. Keep every edge of garment inside frame. No mannequin or person, no frame, no typography beyond jersey number, no extra UI, no watermark.
```

</details>
