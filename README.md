# Latihan TOEFL

Situs ini memuat 10 paket latihan TOEFL ITP. Setiap paket berisi 40 soal Structure & Written Expression dan 50 soal Reading. Mode Latihan menampilkan pembahasan setelah soal dijawab. Mode Simulasi menggunakan batas waktu dan menampilkan hasil setelah pengumpulan.

[Buka situs di GitHub Pages](https://muhammad-zainal-muttaqin.github.io/toefl/)

## Build lokal

Jalankan perintah berikut dengan Node.js 24, lalu buka `index.html` di peramban.

```sh
node tools/build-data.mjs
node tools/check-mock.mjs tools/new/m10/index.mjs
```

Build memeriksa semua paket dan menghasilkan `data.js`. Pemeriksa per paket juga melaporkan panjang bacaan dan sebaran kunci untuk Mock 5–10. Workflow GitHub Actions memeriksa ulang build dan menerbitkan `index.html` serta `data.js`.

Mock 1–4 diadaptasi dari berkas latihan di repositori. Mock 5–10 disusun untuk situs ini. Rincian perubahan soal dan sumber bacaan tercatat di [CHECKPOINT.md](CHECKPOINT.md).
