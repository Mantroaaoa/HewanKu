# Folder Aset Animasi Lottie (`assets/lottie/`)

Letakkan file animasi **Lottie JSON** (`.json`) yang diekspor dari **After Effects (Bodymovin)**, **LottieFiles**, atau **Jitter** di folder ini dengan nama sesuai `id` hewan:

- `belalang.json`
- `capung.json`
- `semut.json`
- `lebah.json`
- `katak.json`
- `kunang.json`
- `cacing.json`
- `kaki-seribu.json`
- `kepik.json`
- `kupu-kupu.json`

Jika file `.json` belum tersedia di folder ini, komponen `AnimalInteractiveCard` otomatis menampilkan **loading singkat lalu fallback mulus ke rig SVG artikulasi GSAP bawaan** tanpa tampilan rusak.

## Pengaturan Segmen Animasi di `data/animals.js`

Setiap hewan memiliki konfigurasi `lottie` seperti contoh ini:

```js
lottie: {
  src: './assets/lottie/belalang.json',
  renderer: 'svg',       // 'svg' (tajam di semua layar) atau 'canvas'
  loop: true,
  segments: {
    idle: null,          // Opsional: contoh [0, 60] untuk loop diam
    active: null         // Opsional: contoh [61, 140] saat diklik/disentuh
  }
}
```

### Cara Menyesuaikan:
1. Jika animasi `.json` hanya punya satu rangkaian gerak, biarkan `idle: null` dan `active: null`. Saat diklik, animasi otomatis diputar ulang dari awal sedikit lebih cepat (`1.25x`) bersamaan dengan efek suara Howler.js.
2. Jika file Lottie kamu memiliki 2 segmen (misal frame `0..60` untuk diam dan `61..140` untuk melompat/terbang), cukup isi `segments.idle` dan `segments.active` sesuai nomor frame.
