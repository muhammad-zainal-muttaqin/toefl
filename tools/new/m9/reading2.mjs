// Bacaan 3 (soal 21–30) dan bacaan 4 (soal 31–40) Mock Test 9.
export const passage3 = {
  title: 'Passage 3', from: 21, to: 30,
  paras: [
    `Anyone who spends a full day at the seashore notices that the level of the ocean does not stay the same. On most coasts the water rises for a little more than six hours, falls for a similar period, and then begins to rise again, so that two high tides and two low tides occur roughly every twenty-four hours and fifty minutes. For centuries observers linked these movements to the Moon, since the tides arrive about fifty minutes later each day, the same delay with which the Moon rises. A full explanation, however, had to wait until Isaac Newton described the law of universal gravitation in 1687.`,
    `According to Newton's theory, every object attracts every other object with a force that weakens as the distance between them increases. The Moon therefore pulls more strongly on the side of the Earth that faces it than on the Earth's center, and more strongly on the center than on the far side. The ocean on the near side is drawn toward the Moon, forming a bulge of water. Less obviously, a second bulge forms on the opposite side, where the water is pulled less strongly than the solid Earth beneath it and is, in effect, left behind. As the Earth rotates, each coastline passes through both bulges, which is why most places experience two high tides a day rather than one.`,
    `The Sun also produces tides, but its effect is somewhat less than half that of the Moon. Although the Sun is vastly more massive, it is about four hundred times farther away, and what matters for tides is not the strength of the pull itself but the difference in pull between one side of the Earth and the other. When the Sun, the Moon, and the Earth are aligned, as they are at new moon and full moon, the two sets of bulges reinforce each other and produce especially high and low tides known as spring tides. The name has nothing to do with the season; it comes from an old word meaning to leap or rise. When the Sun and Moon pull at right angles to each other, during the first and third quarters of the Moon, their effects partly cancel, and the resulting tides, called neap tides, show the smallest range.`,
    `In practice, the tides at any particular place depend heavily on local geography. The shape of the coastline, the depth of the water, and the size of a bay all influence how the ocean responds to these astronomical forces. In the open ocean the tidal range is often less than one meter, but water funneled into a long, narrowing bay can rise to remarkable heights. In the Bay of Fundy, between the Canadian provinces of New Brunswick and Nova Scotia, the difference between high and low water can exceed fifteen meters. Some coasts, by contrast, receive only one high tide a day, and a few enclosed seas, such as the Mediterranean, have tides so small that they are barely noticeable.`,
    `Tides also affect the Earth and Moon over very long periods. The friction of moving water against the sea floor gradually slows the rotation of the Earth, lengthening the day by roughly two thousandths of a second every century. At the same time, the Moon is slowly moving away from the Earth, by about four centimeters a year, a change confirmed by measuring the time it takes laser beams to travel to reflectors left on the lunar surface by astronauts. Over hundreds of millions of years, these small changes add up, and fossil evidence from ancient corals suggests that a year once contained more than four hundred days.`,
  ],
};

export const passage4 = {
  title: 'Passage 4', from: 31, to: 40,
  paras: [
    `Long before anyone succeeded in making a photograph, artists knew how to project an image of the outside world onto a flat surface. The camera obscura, whose name means dark room in Latin, was a closed box or chamber with a small opening on one side. Light passing through the opening formed an upside-down image of the scene outside on the opposite wall, and by the eighteenth century portable versions fitted with lenses and mirrors were widely used by painters as drawing aids. What no one could do was make the image stay. The problem was chemical rather than optical: it required a substance that would change permanently when exposed to light.`,
    `The first person to solve this problem, at least partly, was the French inventor Nicéphore Niépce. Around 1826 he coated a pewter plate with a kind of asphalt that hardens in sunlight, placed it in a camera obscura aimed at the buildings outside his window, and left it exposed for many hours, perhaps for several days. When he washed the plate with a solvent, the unhardened asphalt dissolved, leaving a faint but permanent image of rooftops and a courtyard. The picture is crude, and because the exposure lasted so long, sunlight appears to fall on both sides of the buildings at once. Nevertheless, it is generally regarded as the oldest surviving photograph taken with a camera.`,
    `Niépce later formed a partnership with Louis Daguerre, a painter of theatrical scenery, and after the death of Niépce in 1833 Daguerre continued their experiments. In 1839 he announced a process that produced remarkably detailed images on silver-coated copper plates. The plates were made sensitive with iodine vapor, exposed in the camera for several minutes, developed with the fumes of heated mercury, and finally fixed with a salt solution that removed the remaining sensitive material. The French government purchased the rights to the process and presented it as a gift to the world, and within months daguerreotype studios had opened in Paris, London, and New York. The images, however, had a serious limitation: each was unique and could not be copied.`,
    `Meanwhile, in England, William Henry Fox Talbot had been developing a different approach. Talbot made images on paper treated with silver salts, and in 1841 he patented an improved method, the calotype, in which a brief exposure produced a hidden image that could be brought out by chemical development. The result was a negative, in which light and dark areas were reversed. By placing the negative against another sheet of sensitized paper and exposing it to sunlight, Talbot could produce any number of positive prints. Calotypes were softer and less detailed than daguerreotypes, because the fibers of the paper scattered the light, but the principle of making many prints from a single negative would dominate photography for the next century and a half.`,
    `The two processes were soon overtaken by new techniques. In 1851 the collodion process, which used glass plates coated with a sticky solution, combined the sharpness of the daguerreotype with the reproducibility of the calotype and required exposures of only a few seconds. Photography spread rapidly, and by the 1860s photographers were recording wars, distant landscapes, and the faces of ordinary people who could never have afforded a painted portrait. Within a single generation, a curiosity of the laboratory had become a part of everyday life.`,
  ],
};

export const r3 = [
  {
    n: 21, passage: 2, q: `What is the main topic of the passage?`,
    opts: [`How the gravitational pull of the Moon and Sun produces tides, and what modifies them`, `The scientific career of Isaac Newton`, `The unusual geography of the Bay of Fundy`, `Methods used to measure the distance to the Moon`],
    key: 'A',
    why: `Bacaan menjelaskan penyebab pasang surut, peran Bulan dan Matahari, pengaruh geografi setempat, serta dampak jangka panjangnya.`,
    more: {
      type: `Ide pokok`,
      ev: [`A full explanation, however, had to wait until Isaac Newton described the law of universal gravitation in 1687.`, `In practice, the tides at any particular place depend heavily on local geography.`],
      x: `Paragraf 1 mengenalkan gejala pasang surut, paragraf 2 dan 3 menjelaskan gaya tarik Bulan dan Matahari, paragraf 4 menjelaskan pengaruh geografi, dan paragraf 5 menjelaskan dampak jangka panjang. Pilihan A mencakup semua bagian itu. B salah karena Newton hanya disebut sebagai pencetus teori. C hanya satu contoh di paragraf 4. D hanya satu detail di paragraf 5.`,
      t: `Jika sebuah nama orang atau tempat hanya muncul di satu paragraf, pilihan yang berpusat pada nama itu hampir pasti terlalu sempit untuk soal ide pokok.`,
    },
  },
  {
    n: 22, passage: 2, q: `According to paragraph 1, why did early observers connect the tides with the Moon?`,
    opts: [`The highest tides always occurred at night.`, `Newton had already proved the connection.`, `The tides and the rising of the Moon are both delayed by about fifty minutes each day.`, `The Moon appeared larger whenever the tide was high.`],
    key: 'C',
    why: `Pasang datang sekitar lima puluh menit lebih lambat setiap hari, sama dengan keterlambatan terbitnya Bulan.`,
    more: {
      type: `Detail`,
      ev: [`since the tides arrive about fifty minutes later each day, the same delay with which the Moon rises`],
      x: `Kata "since" dalam kalimat ketiga paragraf 1 memperkenalkan alasan pengamat mengaitkan pasang surut dengan Bulan. Alasannya adalah keterlambatan harian yang sama, yaitu sekitar lima puluh menit. A dan D tidak disebut di bacaan. B salah karena penjelasan Newton datang belakangan ("had to wait until Isaac Newton"), sedangkan pengamat sudah mengaitkannya selama berabad-abad.`,
      t: `Kata since, because, dan as sering menjadi pintu jawaban soal "why". Cocokkan angka yang sama (fifty minutes) antara bacaan dan pilihan.`,
    },
  },
  {
    n: 23, passage: 2, q: `Which of the following best restates the fourth sentence of paragraph 2?`,
    opts: [`The solid Earth is pulled away from the ocean on the side facing the Moon.`, `A bulge also appears on the far side because the water there is attracted less than the Earth itself.`, `The second bulge is harder to see because it is smaller than the first one.`, `Water on the far side is pushed away from the Moon by the rotation of the Earth.`],
    key: 'B',
    why: `Kalimat itu menyatakan tonjolan kedua terbentuk di sisi jauh karena air di sana ditarik lebih lemah daripada bumi padat sehingga tertinggal.`,
    more: {
      type: `Parafrase kalimat`,
      ev: [`Less obviously, a second bulge forms on the opposite side, where the water is pulled less strongly than the solid Earth beneath it and is, in effect, left behind.`],
      x: `Inti kalimat aslinya adalah lokasi tonjolan kedua ("the opposite side") dan penyebabnya ("pulled less strongly than the solid Earth"). Pilihan B memuat keduanya dengan kata lain: "far side" dan "attracted less than the Earth itself". A salah karena membahas sisi yang menghadap Bulan. C salah karena "less obviously" berarti kurang jelas secara nalar, bukan lebih kecil ukurannya. D salah karena penyebabnya bukan rotasi bumi.`,
      t: `Pengecoh parafrase sering mengubah penyebab. Tandai kata "where" atau "because" di kalimat asli, lalu pastikan penyebab yang sama muncul di pilihan.`,
    },
  },
  {
    n: 24, passage: 2, q: `The word "it" in paragraph 3 refers to`,
    opts: [`the Moon`, `the effect`, `the Earth`, `the Sun`],
    key: 'D',
    why: `"It is about four hundred times farther away" berada dalam kalimat yang subjek klausa sebelumnya adalah "the Sun".`,
    more: {
      type: `Rujukan`,
      ev: [`Although the Sun is vastly more massive, it is about four hundred times farther away`],
      x: `Klausa "Although the Sun is vastly more massive" dan klausa utama "it is about four hundred times farther away" membicarakan subjek yang sama. Kontrasnya adalah Matahari lebih besar massanya tetapi jauh lebih jauh letaknya, sehingga "it" merujuk pada "the Sun". A salah karena Bulan adalah pembanding yang lebih dekat. B salah karena "effect" tidak memiliki jarak. C salah karena jarak diukur dari Bumi.`,
      t: `Dalam kalimat dengan although, kata ganti di klausa utama biasanya merujuk pada subjek klausa although. Uji dengan mengganti "it" dengan setiap pilihan.`,
    },
  },
  {
    n: 25, passage: 2, q: `It can be inferred from paragraph 3 that the Moon has a greater tidal effect than the Sun mainly because`,
    opts: [`the Moon is more massive than the Sun`, `the pull of the Moon is felt only at night`, `the Moon is close enough that its pull differs greatly from one side of the Earth to the other`, `the pull of the Sun is canceled by the Moon at every phase`],
    key: 'C',
    why: `Pasang surut bergantung pada selisih tarikan antara dua sisi bumi, dan selisih itu lebih besar untuk Bulan yang jauh lebih dekat.`,
    more: {
      type: `Inferensi`,
      ev: [`what matters for tides is not the strength of the pull itself but the difference in pull between one side of the Earth and the other`],
      x: `Paragraf 3 menyatakan bahwa yang menentukan pasang surut adalah selisih tarikan, bukan besar tarikan itu sendiri. Paragraf 2 sudah menjelaskan bahwa gaya melemah seiring jarak, sehingga benda yang dekat menghasilkan selisih tarikan yang besar antara sisi dekat dan sisi jauh bumi. Dari dua informasi itu dapat disimpulkan bahwa kedekatan Bulan adalah alasan utamanya. A bertentangan dengan "the Sun is vastly more massive". B tidak disebut. D salah karena efek saling meniadakan hanya terjadi pada kuartal pertama dan ketiga.`,
      t: `Inferensi sains sering menggabungkan aturan umum dari satu paragraf dengan contoh dari paragraf lain. Kata "not ... but ..." menandai faktor yang sebenarnya penting.`,
    },
  },
  {
    n: 26, passage: 2, q: `The word "reinforce" in paragraph 3 is closest in meaning to`,
    opts: [`strengthen`, `replace`, `oppose`, `delay`],
    key: 'A',
    why: `Ketika tonjolan dari Bulan dan Matahari saling "reinforce", hasilnya pasang yang sangat tinggi, jadi maknanya memperkuat.`,
    more: {
      type: `Kosakata`,
      ev: [`the two sets of bulges reinforce each other and produce especially high and low tides known as spring tides`],
      x: `Akibat dari "reinforce" dijelaskan langsung, yaitu pasang yang "especially high and low". Hasil yang lebih ekstrem menunjukkan kedua pengaruh saling memperkuat, sehingga sinonimnya "strengthen". C salah karena "oppose" justru sesuai dengan "partly cancel" pada neap tides. B dan D tidak sesuai dengan akibat yang dijelaskan.`,
      t: `Bandingkan kata yang ditanyakan dengan lawannya di kalimat lain. "Reinforce" untuk spring tides dilawankan dengan "cancel" untuk neap tides.`,
    },
  },
  {
    n: 27, passage: 2, q: `According to paragraph 3, neap tides occur when`,
    opts: [`the Sun, the Moon, and the Earth are in a straight line`, `the Moon is full`, `the season changes from winter to spring`, `the Sun and the Moon pull at right angles to each other`],
    key: 'D',
    why: `Neap tides terjadi ketika Matahari dan Bulan menarik dengan sudut siku-siku sehingga efeknya sebagian saling meniadakan.`,
    more: {
      type: `Detail`,
      ev: [`When the Sun and Moon pull at right angles to each other, during the first and third quarters of the Moon, their effects partly cancel, and the resulting tides, called neap tides, show the smallest range.`],
      x: `Kalimat terakhir paragraf 3 menyebut syarat terjadinya neap tides, yaitu tarikan Matahari dan Bulan membentuk sudut siku-siku. A dan B adalah syarat spring tides, bukan neap tides. C adalah jebakan dari nama "spring tides", padahal penulis menegaskan nama itu tidak berhubungan dengan musim.`,
      t: `Jika bacaan membandingkan dua istilah, buat tabel kecil: spring = sejajar, purnama atau bulan baru; neap = siku-siku, kuartal. Pengecoh biasanya diambil dari istilah pasangannya.`,
    },
  },
  {
    n: 28, passage: 2, q: `Why does the author mention the Bay of Fundy in paragraph 4?`,
    opts: [`To show that tides are larger in the open ocean`, `To provide an example of how the shape of a coast can greatly increase the tidal range`, `To contrast Canadian tides with spring tides`, `To argue that the pull of the Moon is strongest in Canada`],
    key: 'B',
    why: `Teluk Fundy adalah contoh teluk panjang menyempit yang membuat pasang naik sangat tinggi.`,
    more: {
      type: `Fungsi retoris`,
      ev: [`water funneled into a long, narrowing bay can rise to remarkable heights`, `the difference between high and low water can exceed fifteen meters`],
      x: `Kalimat sebelum Teluk Fundy menyatakan klaim umum bahwa air yang masuk ke teluk panjang dan menyempit dapat naik sangat tinggi. Teluk Fundy dengan selisih lebih dari lima belas meter adalah contoh nyata klaim itu. A bertentangan dengan bacaan karena pasang di laut lepas sering kurang dari satu meter. C tidak dibahas. D salah karena paragraf ini justru menekankan geografi setempat, bukan kekuatan tarikan Bulan.`,
      t: `Contoh dengan angka ekstrem biasanya mendukung klaim umum tepat sebelumnya. Baca satu kalimat sebelum contoh untuk menemukan klaim itu.`,
    },
  },
  {
    n: 29, passage: 2, q: `Based on paragraph 4, which of the following places would most likely have the smallest tidal range?`,
    opts: [`A long, narrow bay that opens onto the ocean`, `The Bay of Fundy during a spring tide`, `A nearly enclosed sea with only a narrow connection to the ocean`, `A wide estuary that narrows sharply inland`],
    key: 'C',
    why: `Laut yang hampir tertutup, seperti Laut Tengah, memiliki pasang yang hampir tidak terasa.`,
    more: {
      type: `Penerapan`,
      ev: [`a few enclosed seas, such as the Mediterranean, have tides so small that they are barely noticeable`],
      x: `Paragraf 4 memberi dua kelompok contoh: teluk panjang yang menyempit memperbesar pasang, sedangkan laut tertutup seperti Laut Tengah memiliki pasang sangat kecil. Pilihan C memiliki ciri yang sama dengan Laut Tengah. A dan D memiliki ciri teluk yang menyempit sehingga pasangnya justru besar. B adalah tempat dengan pasang terbesar yang disebut bacaan, apalagi saat spring tide.`,
      t: `Dalam soal penerapan, cocokkan ciri situasi baru dengan contoh di bacaan. Ciri "enclosed" mengarah ke Laut Tengah, sedangkan "narrowing" mengarah ke Teluk Fundy.`,
    },
  },
  {
    n: 30, passage: 2, q: `Which of the following can be inferred from paragraph 5 about the length of a day in the distant past?`,
    opts: [`It was shorter than it is today.`, `It was longer than it is today.`, `It was exactly the same as it is today.`, `It cannot be estimated from any available evidence.`],
    key: 'A',
    why: `Hari makin panjang setiap abad dan setahun dulu berisi lebih dari empat ratus hari, sehingga hari pada masa lampau lebih pendek.`,
    more: {
      type: `Inferensi`,
      ev: [`lengthening the day by roughly two thousandths of a second every century`, `a year once contained more than four hundred days`],
      x: `Paragraf 5 menyatakan bahwa gesekan pasang memperlambat rotasi bumi dan memperpanjang hari setiap abad. Jika hari terus memanjang, hari pada masa lampau pasti lebih pendek. Bukti fosil karang memperkuat simpulan ini: jika satu tahun berisi lebih dari empat ratus hari, setiap hari harus lebih pendek daripada sekarang. B membalik arah perubahan. C bertentangan dengan kata "lengthening". D bertentangan dengan disebutnya bukti fosil karang.`,
      t: `Untuk inferensi tentang masa lalu, balikkan arah tren saat ini. Hari sekarang memanjang, jadi hari dulu lebih pendek. Periksa dengan data kedua (400 hari per tahun) agar yakin.`,
    },
  },
];

export const r4 = [
  {
    n: 31, passage: 3, q: `Which of the following best describes the organization of the passage?`,
    opts: [`A single invention is described and then criticized.`, `Several inventors are compared according to their nationalities.`, `A problem is stated, and several unsuccessful solutions are rejected.`, `A technical problem is introduced, and a series of solutions is described in chronological order.`],
    key: 'D',
    why: `Paragraf 1 menyatakan masalah membuat gambar bertahan, lalu paragraf berikutnya menjelaskan solusi Niépce, Daguerre, Talbot, dan proses kolodion secara berurutan waktu.`,
    more: {
      type: `Organisasi`,
      ev: [`What no one could do was make the image stay.`, `The two processes were soon overtaken by new techniques.`],
      x: `Paragraf 1 diakhiri dengan masalah teknis, yaitu belum ada yang mampu membuat gambar menetap. Paragraf 2 sampai 5 menjelaskan solusi berturut-turut menurut tahun: 1826, 1839, 1841, dan 1851. A salah karena bacaan membahas beberapa penemuan dan tidak bernada mengkritik. B salah karena kebangsaan hanya disebut sambil lalu, bukan dasar perbandingan. C salah karena solusi-solusi itu berhasil, walaupun masing-masing memiliki keterbatasan.`,
      t: `Untuk soal organisasi, tulis kata kunci setiap paragraf dan perhatikan tahun-tahunnya. Deretan tahun yang naik menandakan urutan kronologis.`,
    },
  },
  {
    n: 32, passage: 3, q: `The word "crude" in paragraph 2 is closest in meaning to`,
    opts: [`colorful`, `rough`, `ancient`, `valuable`],
    key: 'B',
    why: `Gambar Niépce disebut samar dan memiliki cacat bayangan, sehingga "crude" berarti kasar atau belum halus.`,
    more: {
      type: `Kosakata`,
      ev: [`leaving a faint but permanent image of rooftops and a courtyard`, `The picture is crude, and because the exposure lasted so long, sunlight appears to fall on both sides of the buildings at once.`],
      x: `Paragraf 2 menggambarkan hasil Niépce sebagai "faint" dan memiliki cahaya yang tampak jatuh di dua sisi bangunan sekaligus. Keterangan itu menunjukkan mutu gambar yang kasar dan belum sempurna, sehingga sinonimnya "rough". A salah karena gambar itu tidak berwarna. C benar secara fakta tetapi bukan makna "crude". D bertentangan dengan nada kalimat, yang justru menyebut kekurangan gambar sebelum "Nevertheless".`,
      t: `Kata "Nevertheless" setelah kata yang ditanyakan menandakan kata itu bernada negatif. Coret pilihan bernada positif.`,
    },
  },
  {
    n: 33, passage: 3, q: `Why does the author mention that sunlight appears to fall on both sides of the buildings in the picture made by Niépce?`,
    opts: [`To praise the accuracy of the asphalt process`, `To show that Niépce took the picture at noon`, `To illustrate a consequence of the very long exposure`, `To explain why the plate was washed with a solvent`],
    key: 'C',
    why: `Penulis menyebut bahwa cahaya tampak di dua sisi karena pencahayaan berlangsung sangat lama, sehingga matahari bergerak selama gambar dibuat.`,
    more: {
      type: `Fungsi retoris`,
      ev: [`because the exposure lasted so long, sunlight appears to fall on both sides of the buildings at once`],
      x: `Kata "because" menghubungkan detail cahaya di dua sisi dengan lamanya pencahayaan. Selama berjam-jam atau berhari-hari, matahari berpindah dari satu sisi ke sisi lain, sehingga keduanya tampak terang. Jadi detail itu menggambarkan akibat pencahayaan yang lama. A salah karena detail itu adalah kekurangan, bukan pujian. B tidak dapat disimpulkan. D salah karena pencucian dijelaskan pada kalimat sebelumnya dengan alasan lain.`,
      t: `Dalam soal fungsi, cari konjungsi sebab (because, since) di dekat detail yang ditanyakan. Konjungsi itu biasanya langsung menunjukkan peran detail tersebut.`,
    },
  },
  {
    n: 34, passage: 3, q: `According to paragraph 3, which step in the daguerreotype process removed the remaining light-sensitive material?`,
    opts: [`Treating the plate with a salt solution`, `Exposing the plate to iodine vapor`, `Developing the plate with heated mercury`, `Coating the copper with silver`],
    key: 'A',
    why: `Larutan garam dipakai pada tahap akhir untuk membuang bahan peka cahaya yang tersisa.`,
    more: {
      type: `Detail`,
      ev: [`finally fixed with a salt solution that removed the remaining sensitive material`],
      x: `Paragraf 3 menyebut empat tahap secara berurutan: dibuat peka dengan uap iodin, dipapar di kamera, dikembangkan dengan uap raksa, dan akhirnya dikunci dengan larutan garam. Hanya tahap terakhir yang disebut "removed the remaining sensitive material". B adalah tahap yang justru membuat pelat peka cahaya. C adalah tahap pengembangan. D adalah bahan dasar pelat, bukan tahap pembuangan.`,
      t: `Jika bacaan menyebut deretan tahap, beri nomor setiap tahap. Lalu cocokkan kata kunci soal (removed, remaining) dengan tahap yang tepat.`,
    },
  },
  {
    n: 35, passage: 3, q: `The word "each" in paragraph 3 refers to each`,
    opts: [`studio`, `daguerreotype image`, `copper plate before exposure`, `city`],
    key: 'B',
    why: `"Each was unique and could not be copied" menjelaskan keterbatasan gambar daguerreotype yang disebut sebagai "The images".`,
    more: {
      type: `Rujukan`,
      ev: [`The images, however, had a serious limitation: each was unique and could not be copied.`],
      x: `Kalimat itu diawali subjek "The images", lalu titik dua memperkenalkan keterbatasannya. "Each" berarti setiap gambar tersebut, yaitu setiap gambar daguerreotype. A dan D salah karena studio dan kota tidak dapat disalin seperti gambar. C salah karena pelat sebelum dipapar belum berisi gambar, sehingga ciri "unique" tidak relevan.`,
      t: `Setelah titik dua, kata seperti each, it, atau they biasanya merujuk pada subjek kalimat sebelum titik dua.`,
    },
  },
  {
    n: 36, passage: 3, q: `It can be inferred from paragraph 3 that the French government`,
    opts: [`wanted to prevent other countries from using the process`, `earned large profits from daguerreotype studios`, `disapproved of the partnership between Daguerre and Niépce`, `intended the process to be freely available to the public`],
    key: 'D',
    why: `Pemerintah Prancis membeli hak proses itu lalu memberikannya sebagai hadiah bagi dunia, sehingga proses itu dimaksudkan untuk bebas dipakai.`,
    more: {
      type: `Inferensi`,
      ev: [`The French government purchased the rights to the process and presented it as a gift to the world`],
      x: `Membeli hak lalu memberikannya "as a gift to the world" berarti pemerintah tidak menyimpan proses itu untuk dirinya sendiri. Bukti lain adalah studio yang segera dibuka di Paris, London, dan New York. Jadi dapat disimpulkan bahwa proses itu dimaksudkan untuk tersedia bebas. A bertentangan dengan penyebaran ke London dan New York. B tidak disebut. C tidak memiliki dasar di bacaan.`,
      t: `Ungkapan kiasan seperti "a gift to the world" harus diterjemahkan ke makna praktisnya: gratis dan terbuka untuk semua.`,
    },
  },
  {
    n: 37, passage: 3, q: `According to the passage, what was the main advantage of the calotype over the daguerreotype?`,
    opts: [`It produced sharper and more detailed images.`, `It required no chemical development.`, `It allowed many prints to be made from a single negative.`, `It used glass plates instead of paper.`],
    key: 'C',
    why: `Calotype menghasilkan negatif yang dapat dicetak menjadi banyak gambar positif, sedangkan daguerreotype tidak dapat disalin.`,
    more: {
      type: `Detail`,
      ev: [`Talbot could produce any number of positive prints`, `each was unique and could not be copied`],
      x: `Paragraf 3 menyebut kelemahan daguerreotype, yaitu setiap gambar unik dan tidak dapat disalin. Paragraf 4 menyebut kelebihan calotype, yaitu Talbot dapat membuat "any number of positive prints". A bertentangan dengan pernyataan bahwa calotype "softer and less detailed". B salah karena calotype justru memerlukan "chemical development". D salah karena pelat kaca dipakai pada proses kolodion, bukan calotype.`,
      t: `Soal keunggulan biasanya dijawab dengan menggabungkan kelemahan pihak pertama dan kelebihan pihak kedua. Kata "however" dan "but" menandai kedua bagian itu.`,
    },
  },
  {
    n: 38, passage: 3, q: `Which of the following best restates the last sentence of paragraph 4?`,
    opts: [`Although calotypes were less sharp, the negative-and-print method they introduced remained central to photography for about 150 years.`, `Calotypes were more detailed than daguerreotypes because paper scattered the light evenly.`, `Photographers abandoned the calotype because paper fibers damaged the negatives.`, `Daguerreotypes dominated photography for a century and a half because they were sharper.`],
    key: 'A',
    why: `Kalimat itu mengakui calotype kurang tajam tetapi menegaskan bahwa prinsip negatif dan banyak cetakan bertahan sekitar seratus lima puluh tahun.`,
    more: {
      type: `Parafrase kalimat`,
      ev: [`Calotypes were softer and less detailed than daguerreotypes, because the fibers of the paper scattered the light, but the principle of making many prints from a single negative would dominate photography for the next century and a half.`],
      x: `Kalimat asli memiliki dua bagian yang dihubungkan "but": kelemahan calotype dan keunggulan prinsipnya yang bertahan lama. Pilihan A mempertahankan kedua bagian itu dan mengubah "a century and a half" menjadi "about 150 years". B membalik perbandingan ketajaman. C menambahkan alasan yang tidak ada. D memindahkan keunggulan jangka panjang kepada daguerreotype.`,
      t: `Kalimat dengan "but" memiliki dua gagasan, dan parafrase yang benar harus memuat keduanya. Coret pilihan yang hanya memuat satu bagian atau menukar subjeknya.`,
    },
  },
  {
    n: 39, passage: 3, q: `Which of the following modern practices most closely follows the principle introduced by Talbot?`,
    opts: [`Painting a single portrait from life`, `Projecting an image onto a wall without recording it`, `Producing a one-of-a-kind image that cannot be reproduced`, `Printing many copies of a picture from one master image`],
    key: 'D',
    why: `Prinsip Talbot adalah membuat banyak cetakan dari satu negatif, yang sama dengan mencetak banyak salinan dari satu gambar induk.`,
    more: {
      type: `Penerapan`,
      ev: [`the principle of making many prints from a single negative would dominate photography for the next century and a half`],
      x: `Paragraf 4 menyebut prinsip Talbot secara eksplisit: banyak cetakan dari satu negatif. Pilihan D memindahkan prinsip itu ke praktik modern, yaitu satu gambar induk menghasilkan banyak salinan. A dan C justru menghasilkan satu karya unik, seperti daguerreotype. B menggambarkan camera obscura yang tidak merekam gambar.`,
      t: `Rumuskan prinsip dalam bacaan dengan kata-kata sendiri (satu sumber, banyak salinan), lalu cari pilihan yang memiliki pola sama walaupun bidangnya berbeda.`,
    },
  },
  {
    n: 40, passage: 3, q: `What can be inferred from paragraph 5 about portraits before photography became widespread?`,
    opts: [`They were usually made on glass plates.`, `They were generally too expensive for ordinary people.`, `They were more accurate than photographs.`, `They required exposures of several seconds.`],
    key: 'B',
    why: `Fotografi merekam wajah orang biasa yang tidak pernah mampu membayar potret lukis, sehingga potret sebelumnya mahal bagi kebanyakan orang.`,
    more: {
      type: `Inferensi`,
      ev: [`the faces of ordinary people who could never have afforded a painted portrait`],
      x: `Frasa "could never have afforded a painted portrait" menyatakan bahwa orang biasa tidak mampu membayar potret lukis. Dari sini dapat disimpulkan bahwa sebelum fotografi tersebar, potret umumnya terlalu mahal bagi masyarakat biasa. A salah karena pelat kaca adalah bahan proses kolodion. C tidak dibahas. D mencampurkan waktu pencahayaan kolodion dengan potret lukis.`,
      t: `Bentuk "could never have afforded" adalah petunjuk biaya. Ubah petunjuk itu menjadi pernyataan umum tentang masa sebelum perubahan.`,
    },
  },
];
