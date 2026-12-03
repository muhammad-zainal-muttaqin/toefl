# Brief: pembahasan panjang Structure & Written Expression

## Tujuan
Pengguna berlatih TOEFL ITP di situs latihan buatan sendiri (D:/Project/TOEFL). Setiap soal harus memiliki pembahasan panjang ala bimbel, yang terdiri atas:
- kalimat lengkap dengan bagian yang diuji digarisbawahi dan diberi label;
- penjelasan mengapa kunci benar dan mengapa setiap pilihan lain salah;
- pola;
- tips dan trik;
- 5 contoh soal serupa yang dapat langsung dikerjakan di situs.

Mock 1 sudah selesai dan menjadi standar mutu. Tugas Anda adalah menulis pembahasan untuk 40 soal satu mock test.

## Bahan yang wajib dibaca terlebih dahulu
1. **Contoh format dan standar mutu:** `D:/Project/TOEFL/tools/explain/m1.mjs`. Baca lengkap soal 1–5 dan 16–20. Tingkat kerincian Anda harus setara.
2. **Sumber soal Anda:** berkas `.txt` yang disebut di prompt. Isinya soal, pilihan, kunci, perbaikan, catatan singkat, dan catatan sumber.

## Berkas keluaran
Tulis tepat satu berkas, yaitu path yang disebut di prompt, dengan bentuk berikut:

```js
// Pembahasan panjang Structure & Written Expression Mock Test N.
export default {
  1: { s: `...`, x: `...`, p: `...`, t: `...`, ex: [`...`, `...`, `...`, `...`, `...`] },
  ...
  40: { ... },
};
```

Gunakan template literal (backtick) untuk setiap string. Jangan menulis `${` di dalam string.

Berkas ini panjang. Tulis bertahap, misalnya dengan Write untuk soal 1–15, lalu Edit untuk menambahkan soal 16–28 dan 29–40.

## Aturan isi
**`s` (kalimat lengkap).** Tandai struktur yang diuji dengan `[[teks|label]]`. Label ditulis dalam bahasa Indonesia singkat, misalnya "subjek", "kata kerja utama", "klausa adjektiva", "inversi", "aposisi", "paralel 1", atau "paralel 2". Gunakan 1–3 tanda per kalimat.
- **Structure (1–15):** setelah tanda `[[ ]]` dibuang, `s` harus sama persis dengan kalimat soal yang bagian kosongnya (`___` atau `----`) diisi teks pilihan kunci. Huruf kapital dan spasi tidak dibedakan. Salah ketik di soal ikut disalin.
- **Written Expression (16–40):** `s` adalah kalimat yang sudah dibetulkan. `s` wajib memuat ruas kanan "Perbaikan" dari sumber. Salah ketik lain di sumber boleh dibetulkan dan disebut di `x`.

**`x` (penjelasan, 4–7 kalimat).**
- Structure: jelaskan apa yang dibutuhkan kalimat (urai subjek, kata kerja, dan klausanya), mengapa kunci benar, lalu mengapa setiap pilihan lain salah satu per satu.
- Written Expression: jelaskan aturan yang dilanggar, bentuk yang benar, dan mengapa bagian lain yang digarisbawahi sudah benar. Sebut bagian lain itu secara ringkas.
- Jika sumber mencantumkan "jawaban lain yang juga diterima", tulis `s` dengan kunci utama dan jelaskan di `x` mengapa pilihan lain itu juga dapat diterima.
- Jika sumber menandai "SOAL CACAT":
  - jelaskan bahwa kalimat itu sudah benar atau tidak memiliki satu jawaban yang pasti, dan tunjukkan mengapa setiap bagian benar;
  - isi `s` dengan kalimat soal apa adanya;
  - contoh tetap dibuat untuk konsep yang paling dekat.
- Kutip kata bahasa Inggris dengan tanda kutip ganda, misalnya "were".

**`p` (pola).** Tulis rumus ringkas, misalnya `subjek jamak + of + kata benda tunggal + kata kerja jamak`.

**`t` (tips dan trik ala bimbel, 2–3 kalimat).** Tips harus spesifik untuk soal itu. Contohnya cara eliminasi cepat, kata penanda yang harus dicari, atau rumus hafalan. Jangan menulis nasihat umum seperti "baca dengan teliti".

**`ex` (tepat 5 contoh serupa).** Setiap contoh menguji struktur yang sama dengan kalimat baru.
- Format Structure: `kalimat dengan ___ | A | B | C | D | KUNCI`. Bagian kosong ditulis tepat satu kali sebagai tiga garis bawah.
- Format Written Expression: `kalimat dengan satu kesalahan | bagian A | bagian B | bagian C | bagian D | KUNCI | salah → benar`.
- Pemisah kolom adalah ` | ` (spasi, garis tegak, spasi). Panah perbaikan adalah karakter `→`.
- Pada Written Expression, keempat bagian harus muncul persis sebagai kata utuh di kalimat, berurutan dari kiri ke kanan. Ruas kiri perbaikan harus sama dengan teks bagian kunci.
- Kunci kelima contoh harus bervariasi, dengan minimal 3 huruf berbeda.
- Setiap contoh hanya memiliki satu jawaban benar. Untuk Written Expression, setiap contoh hanya memiliki satu kesalahan.
- Pengecoh harus masuk akal, dengan jenis kesalahan yang sama seperti pengecoh di soal asli.

## Bahasa
- Gunakan bahasa Indonesia baku (EYD V) dalam ragam formal, dengan kalimat lengkap.
- Jangan gunakan partikel percakapan (kok, sih, nih, deh, ya), emoji, atau karakter tanda pisah panjang "—".
- Istilah tata bahasa Inggris boleh dipakai.

## Kunci
- Kunci dari sumber tidak boleh diubah.
- Kerjakan setiap soal sendiri sebelum menulis.
- Jika Anda yakin kunci sumber keliru, tetap tulis pembahasan untuk kunci sumber, lalu cantumkan nomor soal dan alasannya di laporan akhir.

## Pemeriksaan (wajib)
1. Jalankan perintah pemeriksa yang disebut di prompt sampai keluarannya `<id>: OK`. Pemeriksa mencocokkan `s` dengan kunci, format dan jumlah contoh, garis bawah, serta perbaikan.
2. Audit sendiri kelima contoh di setiap soal. Pastikan hanya ada satu jawaban benar dan tidak ada kesalahan kedua. Perbaiki setiap contoh yang meragukan, lalu jalankan pemeriksa lagi.

## Larangan
- Jangan mengubah berkas lain apa pun.
- Jangan menjalankan `node tools/build-data.mjs` tanpa variabel `CHECK`, karena perintah itu menulis ulang `data.js`.
- Jangan menerbitkan apa pun.

## Laporan akhir (ringkas, bahasa Indonesia)
- Path berkas.
- Keluaran terakhir pemeriksa.
- Daftar soal yang kuncinya Anda ragukan, beserta alasannya.
- Salah ketik di sumber yang Anda temukan.
