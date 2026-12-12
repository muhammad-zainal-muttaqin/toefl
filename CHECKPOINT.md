# Status Latihan TOEFL

Repo ini memuat 16 paket. Paket HOTS tampil sebagai Mock Test 1; urutan paket lain ditetapkan melalui `ORDER` di `tools/build-data.mjs`. Nomor Mock pada catatan di bawah merujuk ke id internal (`m1`, `m2`, dan seterusnya). Tiap paket memiliki 40 soal Structure & Written Expression dan 50 soal Reading. Semua soal memiliki pembahasan. Tiap soal Structure & Written Expression juga memiliki lima contoh latihan.

## Penambahan 2026-12-12

- Paket baru `m22` (tampil sebagai Mock Test 17) dirakit dari bahan Reading 225 dan SWE 525: 40 soal Structure & Written Expression dan 5 bacaan / 50 soal Reading, lengkap dengan pembahasan panjang dan lima contoh latihan per soal grammar. Sumbernya adalah screenshot ujian; catatan lengkapnya ada di `pembahasan_swe525.md` dan `pembahasan_reading225.md`.
- `pembahasan_reading225.md` dilengkapi menjadi 5 bacaan utuh, 50 soal berbahasa Inggris dengan opsi A-D, kunci, dan pembahasan.
- Panjang bacaan `m22` (273-370 kata) berada di bawah batas 400 kata pada `check-mock`; ini sesuai sumber aslinya dan tidak dipanjangkan. Sebaran kunci Written Expression juga tidak seimbang (11 dari 25 berkunci D) karena posisi kesalahan mengikuti kalimat sumber.


Situs terbit di [Claude Artifact](https://claude.ai/artifact/Ve934LfKez6HrpQLkXZFgR) dan [GitHub Pages](https://muhammad-zainal-muttaqin.github.io/toefl/).

## Penambahan 2026-12-08

- Paket baru (`m21`, tampil sebagai Mock Test 16) dimasukkan dari bahan Try Out 33326 (Structure & Written Expression 40 soal, Reading 5 bacaan / 50 soal) lengkap dengan pembahasan dan 5 contoh latihan per soal grammar (200 contoh latihan).
- Rujukan baris (`in line X`) pada soal Reading disesuaikan ke nomor paragraf (`in paragraph Y`) agar cocok dengan tampilan dan sorotan aplikasi web. Salah ketik sumber (`Oklahama` → `Oklahoma` pada Written Expression 30) diperbaiki.

## Penggantian paket mudah

- Pengguna meminta paket yang lebih mudah daripada Mock Test 1 dinaikkan kesulitannya. `m1`, `m2`, `m3`, `m13`, dan `m14` dipensiunkan lewat `RETIRED`; penggantinya `m16`-`m20` mengikuti `tools/briefs/brief-hard.md` dan tampil sebagai Mock Test 6, 10, 4, 3, dan 7.
- Urutan kunci `m16`-`m18` hampir sama, sehingga `tools/reshuffle.mjs` mengacak pilihan Structure dan Reading saat build. Written Expression tidak diacak.
- Soal utama paket baru dikerjakan ulang tanpa melihat kunci sebelum pengacakan: 448 dari 450 cocok, dan dua selisih ditinjau serta kuncinya dipertahankan. Contoh latihan hanya diperiksa oleh penulis paket. Fakta bacaan belum diverifikasi ke sumber luar.
- Uji peramban lokal menjawab 450 soal paket baru dengan kunci dan menampilkan pembahasan serta 1.000 contoh latihan, tanpa pesan konsol.
- Tes buta dengan Haiku (effort low) cocok pada 1.327 dari 1.350 kunci. Peninjauan 23 selisih tidak menemukan kunci keliru; Written Expression `m18` nomor 22 dan `m16` nomor 28 ditulis ulang karena rujukan pronominanya lemah. Tes ini tidak membedakan tingkat kesulitan antarpaket.
- Mock Test 13 (`m4`) masih lebih pendek daripada paket lain dan belum diganti.

## Penambahan 2026-12-05

- Paket HOTS (`m11`) disalin dari foto di folder `HOTS/` (tidak ikut repo). Kunci ditentukan oleh AI. Salah ketik sumber diperbaiki.
- Empat paket baru (`m12`-`m15`) meniru gaya HOTS.
- Uji peramban lokal menjawab seluruh 1.350 soal dengan kunci, menampilkan semua pembahasan dan 3.000 contoh latihan, tanpa galat konsol. Soal grammar `m12`-`m15` dan Reading `m15` dikerjakan ulang tanpa melihat kunci; Reading `m12`-`m14` belum.

## Perubahan materi

- Mock 2 dan 4 mendapat pembahasan Written Expression nomor 16–40. Pembahasan Structure yang terputus dipulihkan. Mock 3 diperiksa ulang.
- Mock 6 dan 7 dirakit ulang dari modul yang tersimpan. Mock 8 mendapat 12 soal Written Expression. Mock 9 mendapat bacaan proyeksi peta dan 10 soal Reading. Mock 10 mendapat 50 soal Reading.
- Mock 1 Reading 15 sekarang membedakan tinggi nada dari volume dan bunyi itu sendiri. Kunci soal ini berubah dari D ke C.
- Mock 2 Reading 25 memiliki empat pilihan yang berbeda. Soal 45 secara eksplisit meminta antonim. Soal 50 menanyakan jangkauan tsunami, yang dapat disimpulkan langsung dari contoh Krakatoa.
- Mock 3 Reading 12 dan Mock 4 Reading 5 menunjuk paragraf yang benar. Redaksi Mock 3 Reading 24, 30, dan 41 diperjelas.
- Mock 5 Reading 12 sekarang menguji fungsi contoh ongkos dan waktu pengiriman. Written Expression 21 memeriksa bunyi awal "unique", yaitu /j/, sehingga kuncinya tetap "a unique map".

## Pemeriksaan

Build penuh memeriksa penomoran, kunci, pilihan, perbaikan, contoh, dan bukti kutipan. Pemeriksa paket Mock 5–10 juga menguji panjang bacaan dan sebaran kunci. Uji peramban lokal menjalankan seluruh 900 soal dan memeriksa tampilan 2.000 contoh latihan, 146 sorotan istilah, bukti Reading, dan skor pada 20 bagian. Simulasi dan navigasi diuji pada lebar 390 piksel.

Pemeriksaan editorial berfokus pada materi baru dan soal lama yang ditandai. Pemeriksaan otomatis dan peramban memverifikasi susunan data serta perilaku aplikasi.

## Rujukan untuk materi yang direvisi

- Proyeksi peta, Mock 9. [USGS](https://www.usgs.gov/faqs/how-are-different-map-projections-used) dan [NOAA](https://www.nauticalcharts.noaa.gov/learn/nautical-cartography.html).
- Siklus dan dampak ekologis cicada, Mock 10. [Karban](https://pubmed.ncbi.nlm.nih.gov/24649639/) dan [penerbit studi dampak pada tanah dan pertumbuhan pohon](https://pubmed.ncbi.nlm.nih.gov/35633474/).
- Ekspedisi Lewis dan Clark, Mock 10. [National Archives](https://www.archives.gov/education/lessons/lewis-clark).
- Coesite di Meteor Crater, Mock 10. [Publikasi Chao, Shoemaker, dan Madsen](https://pubs.usgs.gov/publication/70010846).
- Martha Graham, Mock 10. [Martha Graham Dance Company](https://marthagraham.org/wp-content/uploads/2024/10/MGDC-EPK_2025-26.pdf).
- Great Migration, Mock 10. [U.S. Census Bureau](https://www.census.gov/library/visualizations/time-series/demo/the-great-migration.html).
