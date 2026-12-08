# Latihan TOEFL

Halaman `materi.html` memuat kisi-kisi TOEFL ITP yang disusun dari pola soal Mock Test 1–16 dan tes latihan resmi ETS, terjemahan buku panduan peserta TOEFL ITP, kiat belajar, contoh soal Level 1 dan Level 2 dengan pembahasan, serta kalkulator skor tes latihan. Halaman `kosakata.html` memuat kosakata dari 16 paket latihan beserta arti, sinonim, dan contoh kalimat. Halaman `hafalan.html` membagi kosakata itu menjadi paket per Mock Test dan menguji hafalan dua arah dengan jawaban yang diketik. Data keduanya ada di `kosakata-data.js`.

Situs ini memuat 16 paket latihan TOEFL ITP. Setiap paket berisi 40 soal Structure & Written Expression dan 50 soal Reading. Mode Latihan menampilkan pembahasan setelah soal dijawab. Mode Simulasi menggunakan batas waktu dan menampilkan hasil setelah pengumpulan.

[Buka situs di GitHub Pages](https://muhammad-zainal-muttaqin.github.io/toefl/)

## Build lokal

Jalankan perintah berikut dengan Node.js 24, lalu buka `index.html` di peramban.

```sh
node tools/build-data.mjs
node tools/check-mock.mjs tools/new/m16/index.mjs
```

Build memeriksa semua paket dan menghasilkan `data.js`. Pemeriksa per paket juga melaporkan panjang bacaan dan sebaran kunci untuk modul sintetis di `tools/new/` (di luar paket salinan ujian asli seperti `m11` dan `m21`). Workflow GitHub Actions memeriksa ulang build dan menerbitkan `index.html` serta `data.js`.

Mock Test 1 adalah paket HOTS (`tools/new/m11`) yang disalin dari bahan latihan milik pemilik repositori, dengan kunci yang ditentukan oleh AI. Paket lain ditampilkan dalam urutan acak yang ditetapkan oleh `ORDER` di `tools/build-data.mjs`. Paket yang sudah diganti terdaftar di `RETIRED`; berkas sumbernya tetap disimpan, tetapi tidak diterbitkan. Rincian perubahan soal dan sumber bacaan tercatat di [CHECKPOINT.md](CHECKPOINT.md).
