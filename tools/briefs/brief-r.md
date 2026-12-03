# Brief: pembahasan panjang Reading

## Tujuan
Pengguna berlatih TOEFL ITP di situs latihan buatan sendiri (D:/Project/TOEFL). Setiap soal Reading harus memiliki pembahasan ala bimbel bahasa Inggris. Pembahasan itu menjelaskan:
- di mana jawabannya berada di bacaan (bagian itu otomatis disorot hijau di situs);
- parafrase antara kata di bacaan dan kata di pilihan;
- ke mana kata ganti merujuk dan cara melacaknya;
- alur inferensi;
- mengapa setiap pengecoh salah;
- tips dan trik untuk jenis soal itu.

Tugas Anda adalah menulis pembahasan untuk 50 soal Reading satu mock test.

## Sumber
Sumbernya adalah berkas `.txt` yang disebut di prompt. Isinya bacaan per paragraf (`[Paragraf N]`), soal, pilihan, kunci, dan catatan singkat jika ada. Teks bacaan di berkas itu sama persis dengan teks di situs.

## Berkas keluaran
Tulis tepat satu berkas, yaitu path yang disebut di prompt, dengan bentuk berikut:

```js
// Pembahasan panjang Reading Mock Test N.
export default {
  1: { type: `...`, ev: [`...`], x: `...`, t: `...` },
  ...
  50: { ... },
};
```

Gunakan template literal (backtick) untuk setiap string. Jangan menulis `${` di dalam string.

Berkas ini panjang. Tulis bertahap, misalnya dengan Write untuk bacaan 1, lalu Edit untuk menambahkan setiap bacaan berikutnya.

## Aturan isi
**`type`.** Pilih satu nilai persis dari daftar berikut: `Ide pokok`, `Kosakata`, `Rujukan`, `Detail`, `NOT/EXCEPT`, `Inferensi`, `Tujuan penulis`, `Sikap penulis`, `Organisasi`, `Lokasi informasi`, `Paragraf sebelum/sesudah`, `Mata kuliah`, `Parafrase kalimat`, `Fungsi retoris`, `Penerapan`.

**`ev` (letak jawaban, 1–3 kutipan).**
- Setiap kutipan adalah potongan persis dari satu paragraf bacaan soal itu. Salin karakter demi karakter, termasuk huruf kapital, tanda baca, serta apostrof dan tanda kutip lengkung (’ “ ”) jika ada di sumber. Kutipan tidak boleh melintasi dua paragraf.
- Utamakan satu kalimat atau satu klausa yang membuktikan jawaban.
- **Ide pokok:** kutip kalimat topik.
- **NOT/EXCEPT:** kutip bagian yang membenarkan ketiga pilihan lain.
- **Kosakata dan Rujukan:** kutip kalimat yang memuat kata tersebut dan antesedennya.
- **Paragraf sebelum/sesudah:** kutip kalimat pertama atau terakhir bacaan.

**`x` (penjelasan, 4–7 kalimat).**
- Sebut letaknya ("Paragraf 2 menyatakan ...").
- Tunjukkan parafrase dengan menyebut kata di bacaan dan padanannya di pilihan.
- Rujukan: sebut kandidat kata benda sebelum kata ganti, cocokkan jumlah dan maknanya, lalu uji dengan mengganti kata ganti itu.
- Inferensi: tulis alur penalarannya.
- Akhiri dengan alasan setiap pengecoh salah, satu per satu. Contoh alasannya: tidak disebut, bertentangan, terlalu luas atau sempit, salah paragraf, atau memakai kata yang sama tetapi maknanya berbeda.
- Kutip kata bahasa Inggris dengan tanda kutip ganda.

**`t` (tips dan trik ala bimbel, 2–3 kalimat).**
- Tips adalah strategi untuk jenis soal itu yang dikaitkan dengan soal ini. Contohnya strategi substitusi untuk kosakata, pelacakan kata benda terdekat yang cocok jumlahnya untuk rujukan, scanning kata kunci untuk detail, pencarian kalimat pertama paragraf untuk ide pokok, tanda centang tiga pilihan untuk NOT/EXCEPT, dan penghapusan pilihan ekstrem seperti "always" atau "all" untuk inferensi.
- Jangan menyalin kalimat tips yang sama persis ke banyak soal.

## Contoh standar mutu (Mock 1, soal 2 dan 3)
```js
  2: {
    type: `Kosakata`,
    ev: [`The tiniest bird in the world is the male bee hummingbird.`],
    x: `Kata "tiniest" terdapat di kalimat pertama paragraf 1. "Tiniest" adalah bentuk superlatif dari "tiny" yang berarti sangat kecil, jadi padanannya adalah "smallest". Konteks kalimat berikutnya menguatkan makna ini karena burung itu "is so small" sehingga sering dikira serangga. A ("fastest") salah karena kecepatan baru dibahas di paragraf 2 dan tidak berkaitan dengan kata ini. B ("most dangerous") dan C ("noisiest") salah karena bacaan tidak membahas bahaya maupun suara.`,
    t: `Gunakan teknik substitusi: ganti kata yang ditanyakan dengan setiap pilihan, lalu baca ulang kalimatnya. Pilihan yang maknanya tetap sama adalah jawaban. Di sini "The smallest bird in the world" tetap logis dan cocok dengan "so small" di kalimat berikutnya.`,
  },
  3: {
    type: `Inferensi`,
    ev: [`The tiniest bird in the world is the male bee hummingbird.`],
    x: `Paragraf 1 menyatakan bahwa burung terkecil di dunia adalah "the male bee hummingbird", yaitu yang jantan. Penulis sengaja menambahkan kata "male". Jika yang jantan adalah burung terkecil di dunia, yang betina pasti lebih besar, sehingga jawabannya C. A salah karena bacaan hanya menyebut burung ini sering dikira lebah, bukan benar-benar lebah. B salah karena kata "male" justru menyiratkan bahwa betinanya ada. D salah karena bacaan tidak membahas makanan burung ini sama sekali.`,
    t: `Pada soal "It can be inferred", cari kata pembatas kecil di bacaan seperti "male", "only", "most", atau "first", karena kata itu sering menjadi dasar inferensi. Jawaban inferensi tidak tertulis langsung, tetapi pasti benar jika bacaan benar. Coret pilihan yang menambah informasi baru atau bertentangan dengan bacaan.`,
  },
```

## Bahasa
- Gunakan bahasa Indonesia baku (EYD V) dalam ragam formal, dengan kalimat lengkap.
- Jangan gunakan partikel percakapan (kok, sih, nih, deh, ya), emoji, atau karakter tanda pisah panjang "—".

## Kunci
- Kunci dari sumber tidak boleh diubah.
- Kerjakan setiap soal sendiri sebelum menulis.
- Jika Anda yakin kunci sumber keliru, tetap tulis pembahasan untuk kunci sumber, lalu cantumkan nomor soal dan alasannya di laporan akhir.

## Pemeriksaan (wajib)
1. Jalankan perintah pemeriksa yang disebut di prompt sampai keluarannya `<id>: OK`. Pemeriksa mencocokkan setiap kutipan `ev` dengan teks bacaan, serta memeriksa `type`, `x`, dan `t`.
2. Baca ulang setiap `x`. Pastikan alasan untuk ketiga pengecoh ada dan sesuai dengan isi bacaan.

## Larangan
- Jangan mengubah berkas lain apa pun.
- Jangan menjalankan `node tools/build-data.mjs` tanpa variabel `CHECK`, karena perintah itu menulis ulang `data.js`.
- Jangan menerbitkan apa pun.

## Laporan akhir (ringkas, bahasa Indonesia)
- Path berkas.
- Keluaran terakhir pemeriksa.
- Daftar soal yang kuncinya Anda ragukan, beserta alasannya.
