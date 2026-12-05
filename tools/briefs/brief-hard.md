# Brief: paket pengganti yang lebih sulit

## Tujuan
Pengguna menilai beberapa paket di situs latihan TOEFL ITP (D:/Project/TOEFL) terlalu mudah dan meminta soalnya diganti dengan yang setidaknya setingkat paket HOTS. Anda menulis satu paket pengganti, lengkap dengan kunci, pembahasan, dan latihan. Id paket disebut di prompt.

Ikuti seluruh `tools/briefs/brief-mock.md` (skema, berkas, mutu pembahasan, kendali mutu, larangan, laporan). Ketentuan di bawah ini menggantikan bagian yang bertentangan.

## Sasaran kesulitan
- Kalimat Structure dan Written Expression: rata-rata 24-32 kata, dengan klausa berlapis (aposisi, klausa adjektiva, frasa partisipel) yang memisahkan subjek dari kata kerja.
- Structure: pilihan 2-6 kata. Minimal dua pengecoh per soal tampak benar apabila hanya sebagian kalimat yang dibaca.
- Written Expression: kesalahan harus ditemukan lewat analisis struktur (agreement jarak jauh, rujukan pronomina, paralelisme, bentuk kata, inversi). Kesalahan yang terlihat dari dua kata bersebelahan (contoh: "hers novel", "a bound is broke") paling banyak 3 dari 25 soal.
- Reading: 5 bacaan, masing-masing 470-540 kata. Pilihan jawaban rata-rata 6-9 kata. Pengecoh memparafrasakan isi bacaan dengan satu unsur yang keliru. Minimal 55% soal HOTS (inferensi, tujuan penulis, organisasi, parafrase, penerapan, NOT/EXCEPT).
- Kesulitan berasal dari penalaran, bukan dari kosakata langka, fakta luar, atau jawaban yang ambigu.

## Topik
Topik bacaan tidak boleh sama dengan paket lain. Lihat kalimat pembuka semua bacaan yang sudah ada:
`cd D:/Project/TOEFL && node -e "const w={};new Function('window',require('fs').readFileSync('data.js','utf8'))(w);for(const t of w.TOEFL.tests)for(const p of t.sections[1].passages)console.log(p.paras[0].slice(0,110))"`

## Berkas contoh
Susunan modul: `tools/new/m13/`. Standar tingkat kesulitan atas: `tools/new/m7/`. Pakai `title: 'Mock Test <angka id>'`.

## Urutan kunci
Paket sebelumnya memiliki urutan kunci yang hampir sama (diawali "BDACADBC"). Sebelum menulis soal, acak urutan kunci tiap bagian dengan `Math.random()` di Node, lalu susun pilihan mengikuti urutan itu. Jangan meniru urutan kunci paket mana pun.
