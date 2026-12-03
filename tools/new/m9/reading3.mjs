export const passage5 = {
  "title": "Passage 5",
  "from": 41,
  "to": 50,
  "paras": [
    "On a globe, a traveler can trace a route, compare the sizes of islands, and inspect the angle at which a road meets a river. A flat map, however, cannot reproduce all of those relationships at once. A map projection is a rule for assigning positions on the Earth's curved surface to positions on a plane. The rule can be chosen to protect a particular relationship, but some other relationship must change. This can be hard to notice because the completed map usually looks internally consistent. The most useful question is therefore which measurements the map was designed to preserve and where its remaining distortions matter.",
    "The Mercator projection illustrates the value of a deliberate trade-off. Its grid makes a line of constant compass bearing appear straight. A navigator can draw that line between two points and use the angle it makes with the meridians to determine the direction in which to steer. On a long voyage that heading will generally take the ship farther than the shortest route, which usually requires changes of bearing. A navigator concerned with fuel may instead plan the shortest route on a globe or another chart and then divide it into shorter sections, following a constant bearing for each section. The straight line on the Mercator map remains useful, but the reason for using it is ease of navigation, not economy of distance.",
    "The same projection presents a problem for a reader comparing the territorial extent of countries. On the Mercator map the distance between parallels grows toward the poles. Since scale increases in both directions, objects far from the equator occupy more space on the page than an equally large object in the tropics. An equal-area projection takes another approach. When two forests cover the same area on the ground, their images occupy equal areas on the map even if one is flattened or stretched into an unfamiliar shape. A map of forest conversion can thus communicate the relative extent of clearing faithfully while allowing the outlines of the affected regions to look unusual.",
    "The severity of distortion also depends on how much of the world the map covers and how the projection is oriented. A cartographer preparing a map of a narrow region can place the projection's line of low distortion along that region. Over the small area depicted, changes in scale may be too slight to affect everyday measurements. The same projection extended far beyond that strip could produce substantial errors. The statement that a projection distorts scale is consequently too general to tell a land surveyor whether a particular map is suitable. The surveyor needs to know the location and size of the mapped area as well as the accuracy the task requires.",
    "Map readers often encounter this choice indirectly. A newspaper may use a familiar world map as a background for a report about where cropland is expanding. If the display encourages readers to compare the areas of colored regions, the background has become part of the argument. Switching to an equal-area projection changes the visual comparison even though the underlying observations are identical. A well-chosen projection cannot repair biased observations, but it can prevent the picture from adding a bias of its own."
  ]
};

export const r5 = [
  {
    "n": 41,
    "passage": 4,
    "q": "Which of the following best expresses the central argument of the passage?",
    "opts": [
      "All maps should be judged by how closely their outlines resemble a globe.",
      "Navigational charts are generally more reliable than thematic maps.",
      "A projection is best assessed by how its distortions affect the intended use of a map.",
      "Accurate data can remove distortion from any map projection."
    ],
    "key": "C",
    "why": "Penulis menilai proyeksi berdasarkan pengukuran yang dibutuhkan dalam tugas tertentu.",
    "more": {
      "type": "Ide pokok",
      "ev": [
        "The rule can be chosen to protect a particular relationship",
        "the location and size of the mapped area",
        "the picture from adding a bias of its own"
      ],
      "x": "Penulis menilai proyeksi berdasarkan pengukuran yang dibutuhkan dalam tugas tertentu. Kemiripan bentuk hanya salah satu ukuran, dan bagan navigasi dipilih atas alasan yang berbeda dari peta tematik. Data yang baik pun tetap dapat disajikan dengan proyeksi yang mendistorsi luas.",
      "t": "Cari pendapat yang menghubungkan pelayaran, survei, dan peta tematik. Kesamaan ketiganya ialah tujuan pembacaan peta."
    }
  },
  {
    "n": 42,
    "passage": 4,
    "q": "Why does the author mention the angle a plotted line makes with the meridians in paragraph 2?",
    "opts": [
      "To show how a geometric feature of the chart gives a practical steering instruction",
      "To explain why the Earth's meridians are equally far apart",
      "To show that map distance alone determines the amount of fuel needed",
      "To describe the visual distortion of countries near the poles"
    ],
    "key": "A",
    "why": "Sudut tersebut dapat dibaca sebagai petunjuk arah kemudi.",
    "more": {
      "type": "Fungsi retoris",
      "ev": [
        "use the angle it makes with the meridians to determine the direction in which to steer"
      ],
      "x": "Sudut tersebut dapat dibaca sebagai petunjuk arah kemudi. Contoh ini menunjukkan penggunaan praktis sifat geometris peta. Penulis tidak sedang menghitung bahan bakar, membahas jarak antarmeridian, atau menjelaskan pembesaran wilayah kutub.",
      "t": "Cari tindakan yang dilakukan pelaut setelah mengukur sudut. Verba \"steer\" langsung menunjukkan manfaatnya."
    }
  },
  {
    "n": 43,
    "passage": 4,
    "q": "What can be inferred about the shortest course between the endpoints of a typical long voyage described in paragraph 2?",
    "opts": [
      "It generally maintains the same compass bearing throughout.",
      "Its length can be read from any Mercator chart using a single uniform scale.",
      "It becomes a constant-bearing route if the chart includes both endpoints.",
      "On a Mercator chart it need not appear as one straight segment."
    ],
    "key": "D",
    "why": "Garis lurus Mercator menunjukkan haluan konstan.",
    "more": {
      "type": "Inferensi",
      "ev": [
        "that heading will generally take the ship farther",
        "divide it into shorter sections"
      ],
      "x": "Garis lurus Mercator menunjukkan haluan konstan. Karena rute terpendek biasanya membutuhkan perubahan haluan, rute itu dapat berbeda dari satu ruas lurus. Teks tidak menjanjikan skala seragam atau perubahan sifat rute hanya karena kedua ujung tercetak dalam satu peta.",
      "t": "Gabungkan aturan tentang garis lurus dengan keterangan bahwa rute terpendek biasanya memerlukan perubahan haluan."
    }
  },
  {
    "n": 44,
    "passage": 4,
    "q": "According to paragraph 3, what makes a region far from the equator seem too large on a Mercator map?",
    "opts": [
      "Latitude and longitude increase at the same numerical rate.",
      "The local map scale increases in both dimensions toward the poles.",
      "Far northern land is assigned more accurate outlines than land at the equator.",
      "Its outline is spread along one dimension but reduced in the other."
    ],
    "key": "B",
    "why": "Pembesaran skala pada dua arah meningkatkan luas gambar.",
    "more": {
      "type": "Detail",
      "ev": [
        "Since scale increases in both directions"
      ],
      "x": "Pembesaran skala pada dua arah meningkatkan luas gambar. Penjelasan ini tidak bergantung pada perbandingan angka lintang dan bujur, keakuratan garis pantai, atau pemampatan di salah satu arah.",
      "t": "Bedakan \"both directions\" dari klaim yang menyebut pelebaran pada satu sumbu saja."
    }
  },
  {
    "n": 45,
    "passage": 4,
    "q": "The word \"extent\" in paragraph 3 is closest in meaning to",
    "opts": [
      "ownership",
      "distance traveled",
      "shape",
      "size"
    ],
    "key": "D",
    "why": "Konteksnya adalah perbandingan besaran wilayah pada peta.",
    "more": {
      "type": "Kosakata",
      "ev": [
        "territorial extent of countries"
      ],
      "x": "Konteksnya adalah perbandingan besaran wilayah pada peta. \"Size\" sesuai karena kalimat berikutnya membandingkan ruang yang ditempati pada halaman. \"Ownership\", perjalanan, dan bentuk tidak menyatakan besaran wilayah.",
      "t": "Baca satu kalimat setelah istilah. Frasa \"equally large\" menunjukkan bahwa yang dibandingkan adalah ukuran."
    }
  },
  {
    "n": 46,
    "passage": 4,
    "q": "An atlas editor wants readers to compare how much ground burned in two forests at very different latitudes. Which feature should the editor prioritize?",
    "opts": [
      "Preservation of relative area even if forest outlines are distorted",
      "Straight lines representing constant compass bearings",
      "Accurate preservation of each coastline's local angles",
      "A uniform-looking rectangular grid even if the northern forest appears larger"
    ],
    "key": "A",
    "why": "Tujuan editor meminta perbandingan luas, sehingga proyeksi equal-area sesuai.",
    "more": {
      "type": "Penerapan",
      "ev": [
        "their images occupy equal areas on the map",
        "communicate the relative extent of clearing faithfully"
      ],
      "x": "Tujuan editor meminta perbandingan luas, sehingga proyeksi equal-area sesuai. Bentuk hutan dapat berubah selama rasio luas dipertahankan. Haluan, sudut lokal, dan kisi persegi tidak menjamin bahwa luas kedua kawasan dapat dibandingkan.",
      "t": "Terjemahkan kebutuhan pengguna peta ke besaran yang diukur. Kata \"how much ground\" menunjuk luas."
    }
  },
  {
    "n": 47,
    "passage": 4,
    "q": "The phrase \"that strip\" in paragraph 4 refers to",
    "opts": [
      "the projection's entire worldwide coverage",
      "a paper strip hiding the borders of the map",
      "the narrow region aligned with the line of low distortion",
      "the single geometric line used to orient the projection"
    ],
    "key": "C",
    "why": "Strip adalah kawasan sempit yang dipetakan di sekitar garis distorsi rendah.",
    "more": {
      "type": "Rujukan",
      "ev": [
        "map of a narrow region",
        "extended far beyond that strip"
      ],
      "x": "Strip adalah kawasan sempit yang dipetakan di sekitar garis distorsi rendah. Garis tersebut membantu menentukan orientasi, tetapi tidak memiliki lebar kawasan yang dimaksud. Paragraf tidak menyebut potongan kertas atau seluruh dunia sebagai rujukan.",
      "t": "Cari nomina berukuran sempit sebelum frasa rujukan. Bedakan garis acuan dari wilayah yang berada di sekitarnya."
    }
  },
  {
    "n": 48,
    "passage": 4,
    "q": "Which statement about projection choice for field surveying is supported by paragraph 4?",
    "opts": [
      "A projection must preserve scale worldwide before a surveyor can use it locally.",
      "An otherwise distorting projection may be adequate when used over a suitably oriented small area.",
      "Any projection is suitable once the map is printed on a smaller sheet.",
      "Orientation matters only if the surveyor compares continents."
    ],
    "key": "B",
    "why": "Distorsi dapat kecil pada area terbatas yang orientasinya sesuai, meskipun bertambah jauh dari area itu.",
    "more": {
      "type": "Inferensi",
      "ev": [
        "changes in scale may be too slight to affect everyday measurements",
        "extended far beyond that strip could produce substantial errors"
      ],
      "x": "Distorsi dapat kecil pada area terbatas yang orientasinya sesuai, meskipun bertambah jauh dari area itu. Ukuran kertas bukan faktor yang disebut. Orientasi justru dapat membantu survei setempat, tanpa syarat skala akurat untuk seluruh dunia.",
      "t": "Perhatikan perbedaan antara luas wilayah yang dipetakan dan ukuran fisik lembar peta."
    }
  },
  {
    "n": 49,
    "passage": 4,
    "q": "What does the author mean by saying that the background \"has become part of the argument\"?",
    "opts": [
      "The newspaper altered its measurements before printing the map.",
      "The map's projection proves the article's claims independently of the data.",
      "Readers can infer the projection's name from the newspaper's choice of colors.",
      "The projection influences the conclusion readers may draw from the colored regions."
    ],
    "key": "D",
    "why": "Cara menggambar luas dapat mengarahkan kesan pembaca meski data tidak berubah.",
    "more": {
      "type": "Parafrase kalimat",
      "ev": [
        "the background has become part of the argument",
        "even though the underlying observations are identical"
      ],
      "x": "Cara menggambar luas dapat mengarahkan kesan pembaca meski data tidak berubah. Penulis tidak mengatakan bahwa proyeksi mengganti observasi, membuktikan klaim, atau membantu menebak nama dari warna.",
      "t": "Hubungkan frasa kiasan di pertanyaan dengan kalimat berikutnya tentang perbandingan visual."
    }
  },
  {
    "n": 50,
    "passage": 4,
    "q": "How does paragraph 5 develop the discussion?",
    "opts": [
      "It withdraws the distinction between area and shape introduced earlier.",
      "It gives a step-by-step procedure for constructing the Mercator projection.",
      "It shows how a choice discussed earlier can affect interpretation in ordinary reporting.",
      "It presents a new mathematical proof about distances on a globe."
    ],
    "key": "C",
    "why": "Paragraf terakhir menerapkan pembahasan distorsi pada berita tentang perluasan lahan.",
    "more": {
      "type": "Organisasi",
      "ev": [
        "A newspaper may use a familiar world map",
        "prevent the picture from adding a bias of its own"
      ],
      "x": "Paragraf terakhir menerapkan pembahasan distorsi pada berita tentang perluasan lahan. Contoh itu mempertahankan pembedaan luas dan bentuk. Paragraf tidak membangun proyeksi atau menyajikan pembuktian matematis.",
      "t": "Bandingkan jenis contoh terakhir dengan contoh teknis sebelumnya. Keduanya membahas konsekuensi pemilihan proyeksi."
    }
  }
];
