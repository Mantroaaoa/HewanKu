# Folder Audio Narasi HewanKu

Letakkan file rekaman suara manusia (atau voiceover AI natural seperti ElevenLabs / `edge-tts`) di folder ini dengan nama berikut:

- `belalang.mp3`
- `capung.mp3`
- `semut.mp3`
- `lebah.mp3`
- `katak.mp3`

**HewanKu** otomatis memutar file MP3 jika tersedia. Jika file belum ada, aplikasi otomatis beralih (fallback) ke suara yang dipilih pada menu **Pilihan Suara** di halaman utama.

## Contoh Generate Cepat dengan `edge-tts` (Suara Natural Indonesia)

Jika punya Python, kamu bisa membuat suara neural Indonesia (`id-ID-GadisNeural` untuk suara perempuan atau `id-ID-ArdiNeural` untuk suara laki-laki):

```powershell
pip install edge-tts
edge-tts --voice id-ID-GadisNeural --text "Halo, ini belalang hijau! Lihat dua kaki belakangnya yang panjang dan kuat..." --write-media assets/audio/belalang.mp3
```
