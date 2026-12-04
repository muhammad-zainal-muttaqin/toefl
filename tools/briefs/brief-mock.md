# Brief: satu mock test baru bergaya paket HOTS

## Tujuan
Pengguna berlatih TOEFL ITP di situs latihan buatan sendiri (D:/Project/TOEFL). Pengguna memberikan satu paket soal HOTS dan meminta 4 paket baru yang meniru paket itu, lengkap dengan kunci, pembahasan, dan latihan. Anda membuat satu paket. Id dan topik bacaan disebut di prompt.

## Bahan yang wajib dibaca
1. `tools/new/m11/source.mjs`: paket HOTS. Pelajari gaya kalimat, jenis kesalahan Written Expression, jenis soal Reading, dan tingkat kesulitannya. Jangan menyalin kalimat, topik, atau bacaannya.
2. `tools/explain/m1.mjs` (soal 1-5 dan 16-20): standar mutu pembahasan.
3. `tools/lib.mjs`: fungsi `newTest`, `swMore`, `rMore`, `underline`, `highlight`, `keyBalance`.

## Berkas
Buat folder `tools/new/<id>/` berisi `index.mjs` dengan `export default { id, title: 'Mock Test <angka>', sw, passages, r }`. Pecah isi ke beberapa berkas (structure.mjs, written.mjs, reading1.mjs ... reading5.mjs) lalu impor. Tulis berkas satu per satu. Buat `index.mjs` paling akhir. Gunakan template literal untuk string dan jangan menulis `${` di dalamnya.

Skema:
```js
// Structure n 1-15
{ n: 1, q: `kalimat dengan tepat satu ___`, opts: [`..`,`..`,`..`,`..`], key: 'B', why: `satu kalimat`,
  more: { s: `kalimat lengkap dengan [[teks|label]]`, x: `penjelasan`, p: `pola`, t: `tips`,
          ex: [ `kalimat ___ | A | B | C | D | KUNCI`, /* tepat 5 */ ] } }
// Written Expression n 16-40
{ n: 16, q: `kalimat dengan satu kesalahan`, opts: [4 bagian persis dari q, berurutan], key: 'C', fix: `salah → benar`, why: `..`,
  more: { s: `kalimat yang sudah dibetulkan dengan [[..|label]]`, x, p, t,
          ex: [ `kalimat | bagian A | bagian B | bagian C | bagian D | KUNCI | salah → benar`, /* tepat 5 */ ] } }
// passages: tepat 5
{ title: 'Passage 1', from: 1, to: 10, paras: [`..`] }
// Reading n 1-50, 10 soal per bacaan
{ n: 1, passage: 0, q: `..`, opts: [4], key: 'A', why: `..`, hlAfter: `opsional`,
  more: { type: `..`, ev: [`kutipan persis dari bacaan`], x: `..`, t: `..` } }
```

## Ketentuan soal
- Gaya mengikuti paket HOTS: kalimat faktual akademik (sains, sejarah, seni, tokoh Amerika), tetapi lebih menantang dengan klausa berlapis dan pengecoh yang kuat. Panjang kalimat Structure dan Written Expression 18-35 kata.
- Cakupan tata bahasa mengikuti paket HOTS: subjek ganda atau hilang, aposisi, klausa adjektiva dan nomina, partisipel, it sebagai subjek, perbandingan, bentuk kata (adjektiva, adverbia, nomina, verba), paralelisme, urutan kata, pasif, agreement, tunggal/jamak, artikel, preposisi, pronomina objek pada phrasal verb, inversi, kondisional.
- Reading: 5 bacaan, masing-masing 400-500 kata dalam 3-5 paragraf. Campur jenis soal: main idea, vocabulary (`The word "X" in paragraph N is closest in meaning to`), reference (`The word "it" in paragraph N refers to`), detail, NOT/EXCEPT, inference, tujuan penulis (`Why does the author mention "X" (paragraph N)?`), organisasi, parafrase, penerapan. Minimal 40% HOTS.
- Fakta di bacaan harus benar. Hindari angka atau klaim yang tidak Anda yakini.
- Pertanyaan yang mengutip istilah memakai tanda kutip ganda lurus, satu kutipan per pertanyaan, dan istilah itu harus ada persis di bacaan. Jika kemunculan pertama di paragraf itu bukan yang dimaksud, isi `hlAfter` dengan teks persis sebelum istilah.
- Sebaran kunci per bagian (Structure, Written Expression, Reading): tiap huruf 15-35%, tidak lebih dari 3 huruf sama berturut-turut. Kunci contoh (`ex`) juga bervariasi, minimal 3 huruf berbeda per soal.

## Ketentuan pembahasan
Bahasa Indonesia baku (EYD V), formal, tanpa emoji, tanpa partikel percakapan, tanpa karakter "—" di teks pembahasan.
- `more.x` Structure/WE: 4-7 kalimat; alasan kunci benar, alasan setiap pilihan lain salah (Structure) atau mengapa bagian lain benar (WE).
- `more.s` Structure: setelah tanda `[[ ]]` dibuang harus sama dengan `q` yang diisi pilihan kunci. WE: memuat ruas kanan `fix`.
- `more.t`: tips dan trik ala bimbel yang spesifik untuk soal itu.
- `more.ex`: tepat 5 contoh serupa, satu jawaban benar; WE tepat satu kesalahan, bagian bergaris bawah persis dan berurutan, ruas kiri perbaikan sama dengan bagian kunci.
- Reading `more.type`: salah satu dari R_TYPES di lib.mjs. `ev`: 1-3 kutipan persis. `x`: 4-7 kalimat (letak jawaban, parafrase, pelacakan rujukan, alasan tiap pengecoh). `t`: tips untuk jenis soal itu.

## Kendali mutu
1. `cd "D:/Project/TOEFL" && node tools/check-mock.mjs tools/new/<id>/index.mjs` sampai `OK`.
2. Kerjakan ulang setiap soal dan contoh tanpa melihat kunci. Perbaiki yang punya dua jawaban atau dua kesalahan, lalu jalankan pemeriksa lagi.

## Larangan
Jangan mengubah berkas di luar folder Anda. Jangan menjalankan build-data.mjs. Jangan commit, push, atau menerbitkan.

## Laporan akhir (ringkas)
Path berkas, keluaran pemeriksa, dan soal yang masih Anda ragukan.
