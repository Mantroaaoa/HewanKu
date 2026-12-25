# Folder Aset Animasi Rive (`assets/rive/`)

Letakkan file animasi `.riv` yang diekspor dari **Rive Editor** di folder ini dengan nama sesuai `id` hewan:

- `belalang.riv`
- `capung.riv`
- `semut.riv`
- `lebah.riv`
- `katak.riv`
- `kunang.riv`
- `cacing.riv`
- `kaki-seribu.riv`
- `kepik.riv`
- `kupu-kupu.riv`

Jika file `.riv` belum tersedia di folder ini, komponen `AnimalInteractiveCard` otomatis menampilkan **loading singkat lalu fallback mulus ke rig SVG artikulasi GSAP bawaan** tanpa tampilan rusak.

## Pengaturan Nama Artboard, State Machine, dan Input di Editor Rive

Sesuaikan nilai pada properti `rive` di `data/animals.js` agar cocok persis dengan file `.riv` buatanmu:

```js
rive: {
  src: './assets/rive/belalang.riv',
  artboard: 'Belalang',          // Opsional: kosongkan/null untuk artboard default
  stateMachine: 'State Machine 1',
  inputs: {
    tap: 'onTap',                // Tipe Trigger (dijalankan saat hewan diklik/disentuh)
    active: 'isActive',          // Tipe Boolean (true selama ~2.8 detik saat beraksi)
    behavior: 'behavior'         // Tipe Number (opsional, untuk memilih variasi gerak 1, 2, 3)
  }
}
```

### Cara Menyesuaikan:
1. **Artboard**: Samakan `artboard` dengan nama artboard di panel Hierarchy Rive (atau biarkan `null` untuk memakai artboard utama).
2. **State Machine**: Samakan `stateMachine` dengan nama state machine aktif di tab Animate (default: `State Machine 1`).
3. **Inputs**: Tambahkan input bernama `onTap` (Trigger), `isActive` (Boolean), atau `behavior` (Number) di panel Inputs Rive agar gerakan antena, kaki, dan sayap langsung merespons sentuhan dan tombol aksi.
