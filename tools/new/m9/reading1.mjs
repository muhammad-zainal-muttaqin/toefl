// Bacaan 1 (soal 1–10) dan bacaan 2 (soal 11–20) Mock Test 9.
export const passage1 = {
  title: 'Passage 1', from: 1, to: 10,
  paras: [
    `Ecologists use the term keystone species for an organism whose influence on its environment is far greater than its abundance would suggest. Just as the wedge-shaped stone at the top of an arch holds the other stones in place, a keystone species maintains the structure of an entire community, and its removal can cause that community to change in ways that are difficult to reverse. Among the animals of North America, few fit this description as clearly as the beaver, a large rodent that reshapes streams and valleys more thoroughly than any other creature except humans.`,
    `The beaver's influence begins with the dam. Using its powerful incisors, which grow continuously throughout its life, a beaver fells small trees and drags the branches into a stream, where it packs them together with mud and stones. The resulting barrier slows the current and creates a pond deep enough that its surface does not freeze to the bottom in winter. In the middle of this pond the beaver builds a lodge whose entrances lie underwater, so that the animal can reach its stored food supply even when the pond is covered with ice. A single family may maintain several dams along the same stream, and some dams have been repaired by successive generations for decades.`,
    `The ponds created in this way transform the surrounding landscape. Water spreads across the valley floor and soaks into the ground, raising the water table and turning dry meadows into wetlands. These wetlands support a far greater variety of life than the fast-flowing streams they replace. Insects that require still water multiply, and they in turn feed frogs, fish, and birds. Moose browse on the willows that thrive along the edges of beaver ponds, and ducks and herons nest among the flooded trees. Even after a pond is abandoned and its dam collapses, the layer of rich sediment that accumulated behind the dam forms a fertile meadow that may persist for centuries.`,
    `Beavers also alter the movement of water in ways that benefit people. Because their dams slow the flow of streams, they reduce the severity of floods downstream after heavy rains and release stored water gradually during dry periods. The ponds trap sediment and pollutants that would otherwise be carried into rivers, and the wet vegetation that surrounds them can act as a natural firebreak. During several recent wildfires in the western United States, investigators observed strips of green, unburned land along streams occupied by beavers while the hillsides around them were reduced to ash.`,
    `Yet for much of the past three centuries, beavers were treated mainly as a source of fur. Demand for felt hats in Europe drove trappers across the continent, and by 1900 the beaver had been eliminated from most of its former range. The consequences were not understood at the time. As dams decayed, ponds drained, streams cut deeper channels, and many valleys that had once been green became dry and eroded. Today, some land managers are attempting to reverse this process by returning beavers to streams where they once lived, and in places where the animals cannot yet survive, crews build artificial dams that imitate their work. The early results suggest that a rodent long regarded as a nuisance may be one of the most cost-effective tools available for restoring damaged watersheds.`,
  ],
};

export const passage2 = {
  title: 'Passage 2', from: 11, to: 20,
  paras: [
    `During the 1930s, a series of severe droughts struck the southern Great Plains of the United States, a region that includes parts of Kansas, Colorado, New Mexico, Texas, and Oklahoma. Rainfall in the area had always been unpredictable, but the drought that began in 1931 lasted, with brief interruptions, for most of the decade. As crops withered and the soil dried, powerful winds lifted the exposed earth into enormous clouds of dust. The affected area soon became known as the Dust Bowl, and the disaster it suffered remains one of the worst environmental catastrophes in the nation's history.`,
    `Drought alone, however, does not explain the scale of the disaster. For thousands of years the plains had been covered by deep-rooted grasses that held the soil in place and retained moisture even in dry years. In the decades before the drought, this grassland was plowed up at an extraordinary rate. High wheat prices during the First World War, the availability of cheap land, and the arrival of gasoline-powered tractors encouraged farmers to break millions of acres of sod. When wheat prices collapsed in the 1920s, many farmers responded by planting even more land in an effort to maintain their incomes. By the time the rains failed, little of the original grass cover remained to anchor the soil.`,
    `The storms that followed were unlike anything most residents had ever experienced. Some approached as black walls of dust thousands of feet high, turning midday into darkness and forcing people to tie ropes between their houses and barns so that they would not become lost. Dust seeped through closed windows and settled on food, furniture, and bedding. Livestock died after inhaling it, and doctors reported a sharp increase in a respiratory illness that came to be called dust pneumonia. The most famous storm, which struck on April 14, 1935, a day later remembered as Black Sunday, carried an estimated three hundred thousand tons of topsoil from the plains.`,
    `The human cost was severe. Thousands of families lost their farms when they could no longer pay their debts, and roughly a quarter of a million people left the region during the decade. Many traveled west to California, where they hoped to find work picking fruit and cotton. There they were often treated with suspicion and hostility, and the name Okies, originally applied to migrants from Oklahoma, became a general insult for poor newcomers from the plains. Their hardships were later recorded in photographs, songs, and novels that shaped how Americans remembered the period.`,
    `The federal government eventually responded with measures intended to prevent a similar disaster. In 1935 Congress established the Soil Conservation Service, which paid farmers to adopt practices such as contour plowing, crop rotation, and the planting of rows of trees to break the force of the wind. The government also purchased damaged farmland and returned some of it to grass. These programs, together with the return of normal rainfall in the early 1940s, gradually restored the region's agriculture. Although droughts have struck the plains several times since then, none has produced storms on the scale of the 1930s, a fact that many historians attribute to the conservation methods introduced during the crisis.`,
  ],
};

export const r1 = [
  {
    n: 1, passage: 0, q: `What is the passage mainly about?`,
    opts: [`The methods beavers use to build lodges and store food`, `The history of the fur trade in North America`, `The ways in which beavers shape ecosystems and the reasons their return is valued`, `The causes of wildfires in the western United States`],
    key: 'C',
    why: `Seluruh bacaan membahas beaver sebagai keystone species yang mengubah lingkungan dan alasan beaver kini dikembalikan ke sungai.`,
    more: {
      type: `Ide pokok`,
      ev: [`few fit this description as clearly as the beaver`, `The early results suggest that a rodent long regarded as a nuisance may be one of the most cost-effective tools available for restoring damaged watersheds.`],
      x: `Paragraf 1 memperkenalkan beaver sebagai contoh keystone species. Paragraf 2 sampai 4 menjelaskan bendungan, kolam, lahan basah, dan manfaatnya bagi manusia, sedangkan paragraf 5 menjelaskan kepunahan lokal beaver dan upaya mengembalikannya. Pilihan C mencakup kedua bagian besar itu. A hanya membahas isi paragraf 2. B hanya menyinggung paragraf 5. D hanya menyinggung satu contoh di paragraf 4.`,
      t: `Untuk soal ide pokok, pilih jawaban yang mencakup paragraf pertama sampai terakhir. Coret pilihan yang hanya cocok dengan satu paragraf, walaupun isinya benar.`,
    },
  },
  {
    n: 2, passage: 0, q: `The word "fells" in paragraph 2 is closest in meaning to`,
    opts: [`cuts down`, `climbs`, `carries`, `plants`],
    key: 'A',
    why: `Beaver memakai gigi serinya untuk menebang pohon kecil, jadi "fells" berarti "cuts down".`,
    more: {
      type: `Kosakata`,
      ev: [`Using its powerful incisors, which grow continuously throughout its life, a beaver fells small trees and drags the branches into a stream`],
      x: `Konteksnya adalah gigi seri yang kuat ("powerful incisors") dan kegiatan sesudahnya, yaitu menyeret dahan ke sungai. Agar dahan dapat diseret, pohon harus lebih dahulu ditumbangkan, sehingga "fells" bermakna "cuts down". B salah karena memanjat tidak memerlukan gigi seri. C salah karena membawa sudah dinyatakan oleh "drags". D salah karena beaver tidak menanam pohon.`,
      t: `Ganti kata yang ditanyakan dengan setiap pilihan, lalu baca ulang kalimatnya. Petunjuk alat (incisors) dan tindakan berikutnya (drags the branches) biasanya cukup untuk menebak makna.`,
    },
  },
  {
    n: 3, passage: 0, q: `According to paragraph 2, why does a beaver build its lodge with underwater entrances?`,
    opts: [`To hide the lodge from human trappers`, `To keep the lodge cool during the summer`, `To prevent the dam from breaking during floods`, `To reach its stored food when the pond is frozen`],
    key: 'D',
    why: `Bacaan menyatakan pintu di bawah air memungkinkan beaver mencapai persediaan makanannya walaupun kolam tertutup es.`,
    more: {
      type: `Detail`,
      ev: [`so that the animal can reach its stored food supply even when the pond is covered with ice`],
      x: `Frasa "so that" langsung menyatakan tujuan pintu bawah air. "Covered with ice" diparafrasakan menjadi "frozen", dan "stored food supply" menjadi "stored food". A salah karena pemburu tidak disebut di paragraf 2. B salah karena musim panas tidak dibahas. C salah karena kekuatan bendungan tidak dikaitkan dengan pintu pondok.`,
      t: `Soal "why" pada detail biasanya dijawab oleh penanda tujuan seperti so that, in order to, atau to. Cari penanda itu di dekat kata kunci "lodge" dan "underwater".`,
    },
  },
  {
    n: 4, passage: 0, q: `The word "they" in paragraph 3 refers to`,
    opts: [`streams`, `wetlands`, `insects`, `frogs`],
    key: 'B',
    why: `Dalam "the fast-flowing streams they replace", yang menggantikan sungai berarus deras adalah lahan basah.`,
    more: {
      type: `Rujukan`,
      ev: [`These wetlands support a far greater variety of life than the fast-flowing streams they replace.`],
      x: `"They" pertama di paragraf 3 terdapat dalam klausa "they replace", yang menerangkan "the fast-flowing streams". Subjek yang melakukan penggantian adalah "These wetlands", karena lahan basah muncul menggantikan sungai berarus deras. A salah karena sungai justru yang digantikan, bukan yang menggantikan. C dan D salah karena serangga dan katak baru disebut pada kalimat berikutnya.`,
      t: `Jangan langsung memilih kata benda terdekat. Masukkan setiap pilihan ke posisi "they" dan uji maknanya: "streams replace streams" tidak masuk akal, sedangkan "wetlands replace streams" masuk akal.`,
    },
  },
  {
    n: 5, passage: 0, q: `It can be inferred from paragraph 3 that an abandoned beaver pond`,
    opts: [`can continue to benefit the landscape long after the beavers leave`, `quickly returns to the condition of a fast-flowing stream`, `is avoided by moose and ducks`, `loses its sediment when the dam collapses`],
    key: 'A',
    why: `Sedimen subur di bekas kolam membentuk padang rumput yang dapat bertahan berabad-abad, sehingga manfaatnya tetap ada setelah beaver pergi.`,
    more: {
      type: `Inferensi`,
      ev: [`Even after a pond is abandoned and its dam collapses, the layer of rich sediment that accumulated behind the dam forms a fertile meadow that may persist for centuries.`],
      x: `Kalimat terakhir paragraf 3 menyebut bahwa setelah kolam ditinggalkan, sedimen membentuk "fertile meadow" yang bertahan "for centuries". Dari sini dapat disimpulkan bahwa pengaruh beaver tetap terasa lama setelah hewannya pergi. B bertentangan dengan keberadaan padang rumput subur. C salah karena paragraf menyebut moose dan bebek hidup di sekitar kolam, bukan menghindarinya. D bertentangan dengan pernyataan bahwa sedimen justru tetap tinggal dan membentuk padang rumput.`,
      t: `Inferensi yang benar hanya selangkah dari teks. Cari kalimat dengan "even after" atau "persist", lalu pilih jawaban yang menyimpulkan akibatnya tanpa menambah informasi baru.`,
    },
  },
  {
    n: 6, passage: 0, q: `Why does the author mention wildfires in the western United States in paragraph 4?`,
    opts: [`To explain why beaver populations declined`, `To argue that beavers are a cause of forest fires`, `To give evidence that beaver habitats can resist the spread of fire`, `To compare the damage caused by floods with that caused by fires`],
    key: 'C',
    why: `Kebakaran itu disebut sebagai bukti bahwa lahan basah beaver tetap hijau dan tidak terbakar.`,
    more: {
      type: `Fungsi retoris`,
      ev: [`the wet vegetation that surrounds them can act as a natural firebreak`, `investigators observed strips of green, unburned land along streams occupied by beavers while the hillsides around them were reduced to ash`],
      x: `Paragraf 4 lebih dahulu menyatakan klaim bahwa vegetasi basah dapat menjadi "natural firebreak". Kalimat tentang kebakaran di barat Amerika Serikat kemudian memberikan bukti pengamatan: lahan di sepanjang sungai berberang tetap hijau, sedangkan lereng di sekitarnya menjadi abu. Jadi fungsi contoh itu adalah mendukung klaim. A salah karena penurunan populasi beaver dibahas di paragraf 5. B bertentangan dengan isi paragraf. D salah karena tidak ada perbandingan kerusakan banjir dan kebakaran.`,
      t: `Untuk soal "Why does the author mention", baca kalimat sebelum contoh. Biasanya contoh itu berfungsi membuktikan klaim di kalimat sebelumnya.`,
    },
  },
  {
    n: 7, passage: 0, q: `According to paragraph 4, beaver dams benefit people in all of the following ways EXCEPT`,
    opts: [`reducing the severity of floods`, `providing fur for clothing`, `trapping pollutants before they reach rivers`, `releasing water gradually during dry periods`],
    key: 'B',
    why: `Bulu beaver disebut di paragraf 5 sebagai alasan perburuan, bukan sebagai manfaat bendungan di paragraf 4.`,
    more: {
      type: `NOT/EXCEPT`,
      ev: [`they reduce the severity of floods downstream after heavy rains and release stored water gradually during dry periods`, `The ponds trap sediment and pollutants that would otherwise be carried into rivers`],
      x: `Paragraf 4 menyebut tiga manfaat yang sesuai dengan pilihan A, C, dan D: mengurangi banjir, menahan polutan, dan melepaskan air secara perlahan saat kering. Pilihan B tidak terdapat di paragraf 4. Bulu memang disebut di paragraf 5, tetapi sebagai alasan beaver diburu, bukan sebagai manfaat bendungan. Jebakannya adalah informasi yang benar menurut bacaan tetapi berada di paragraf lain.`,
      t: `Untuk soal EXCEPT, centang pilihan yang ditemukan di paragraf yang disebut. Pilihan yang tersisa adalah jawaban, walaupun informasinya muncul di paragraf lain.`,
    },
  },
  {
    n: 8, passage: 0, q: `Which of the following best restates the fourth sentence of paragraph 5?`,
    opts: [`Streams became deeper because trappers built new dams in the valleys.`, `Valleys dried out first, and as a result the beavers abandoned their dams.`, `The decay of dams was caused by erosion in once-green valleys.`, `The loss of dams led to drained ponds, deeper stream channels, and drier, eroded valleys.`],
    key: 'D',
    why: `Kalimat itu menyatakan urutan sebab akibat: bendungan rusak, kolam surut, sungai makin dalam, dan lembah menjadi kering serta tererosi.`,
    more: {
      type: `Parafrase kalimat`,
      ev: [`As dams decayed, ponds drained, streams cut deeper channels, and many valleys that had once been green became dry and eroded.`],
      x: `Kalimat aslinya diawali "As dams decayed", yang menunjukkan bahwa rusaknya bendungan menjadi pemicu. Akibatnya berurutan: kolam surut, sungai mengikis saluran yang lebih dalam, dan lembah menjadi kering serta tererosi. Pilihan D mempertahankan urutan dan hubungan sebab akibat itu. A salah karena pemburu tidak membangun bendungan. B membalik sebab akibat. C juga membalik sebab akibat karena menjadikan erosi sebagai penyebab rusaknya bendungan.`,
      t: `Dalam soal parafrase, tandai sebab dan akibat di kalimat asli. Pengecoh paling umum adalah pilihan yang membalik arah sebab akibat.`,
    },
  },
  {
    n: 9, passage: 0, q: `The author's attitude toward efforts to return beavers to streams can best be described as`,
    opts: [`cautiously optimistic`, `strongly opposed`, `indifferent`, `openly mocking`],
    key: 'A',
    why: `Penulis menilai hasil awal menjanjikan tetapi memakai kata "suggest" dan "may", sehingga sikapnya optimis dengan hati-hati.`,
    more: {
      type: `Sikap penulis`,
      ev: [`The early results suggest that a rodent long regarded as a nuisance may be one of the most cost-effective tools available for restoring damaged watersheds.`],
      x: `Kalimat terakhir bacaan menyebut beaver mungkin menjadi salah satu alat paling hemat biaya untuk memulihkan daerah aliran sungai. Penilaian itu positif, tetapi diredam dengan "early results", "suggest", dan "may", sehingga penulis tidak mengklaim kepastian. B salah karena penulis tidak menolak upaya itu. C salah karena penulis jelas menunjukkan penilaian. D salah karena tidak ada nada mengejek.`,
      t: `Untuk soal sikap, cari kata penilai (cost-effective) dan kata pelunak (suggest, may, early). Positif + pelunak = cautiously optimistic.`,
    },
  },
  {
    n: 10, passage: 0, q: `Based on the passage, which of the following would most likely result from returning beavers to a dry, eroded valley?`,
    opts: [`The stream would flow faster and cut a deeper channel.`, `Moose would leave the area because willows would disappear.`, `The water table would rise and wetland plants would spread.`, `Floods downstream would become more severe after heavy rain.`],
    key: 'C',
    why: `Kolam beaver meresapkan air ke tanah sehingga muka air tanah naik dan padang kering berubah menjadi lahan basah.`,
    more: {
      type: `Penerapan`,
      ev: [`Water spreads across the valley floor and soaks into the ground, raising the water table and turning dry meadows into wetlands.`],
      x: `Paragraf 3 menjelaskan bahwa kolam beaver menaikkan muka air tanah dan mengubah padang kering menjadi lahan basah. Jika beaver dikembalikan ke lembah kering, akibat yang paling mungkin adalah hal yang sama, yaitu pilihan C. A menggambarkan keadaan ketika bendungan hilang (paragraf 5). B bertentangan dengan paragraf 3 karena willow justru tumbuh subur di tepi kolam. D bertentangan dengan paragraf 4 yang menyatakan bendungan mengurangi banjir.`,
      t: `Soal penerapan meminta Anda memindahkan proses dalam bacaan ke situasi baru. Cari paragraf yang menjelaskan proses itu, lalu pilih akibat yang sama arahnya.`,
    },
  },
];

export const r2 = [
  {
    n: 11, passage: 1, q: `Which of the following best states the main idea of the passage?`,
    opts: [`Wheat farming was more profitable in the 1920s than in the 1930s.`, `A drought combined with destructive farming practices produced a disaster that led to lasting changes in land management.`, `Migrants from Oklahoma were treated unfairly when they arrived in California.`, `Federal programs were unable to restore agriculture on the southern plains.`],
    key: 'B',
    why: `Bacaan menjelaskan penyebab Dust Bowl (kekeringan dan pembajakan padang rumput), akibatnya, dan langkah konservasi yang menyusul.`,
    more: {
      type: `Ide pokok`,
      ev: [`Drought alone, however, does not explain the scale of the disaster.`, `The federal government eventually responded with measures intended to prevent a similar disaster.`],
      x: `Paragraf 1 dan 2 menyebut dua penyebab bencana, yaitu kekeringan dan hilangnya rumput akibat pembajakan. Paragraf 3 dan 4 menjelaskan dampaknya, dan paragraf 5 menjelaskan program konservasi yang dampaknya bertahan. Pilihan B mencakup seluruh alur itu. A dan C hanya detail kecil. D bertentangan dengan paragraf 5 yang menyatakan pertanian berangsur pulih.`,
      t: `Ide pokok bacaan sebab akibat biasanya memuat sebab, akibat, dan tanggapan. Pilih jawaban yang paling luas tetapi tetap sesuai dengan isi bacaan.`,
    },
  },
  {
    n: 12, passage: 1, q: `What is the main purpose of paragraph 2?`,
    opts: [`To describe the appearance of the dust storms`, `To explain why wheat prices collapsed after the war`, `To list the states affected by the drought`, `To show that human activity contributed to the severity of the disaster`],
    key: 'D',
    why: `Paragraf 2 menunjukkan bahwa pembajakan padang rumput oleh petani memperparah bencana, bukan kekeringan saja.`,
    more: {
      type: `Tujuan penulis`,
      ev: [`Drought alone, however, does not explain the scale of the disaster.`, `this grassland was plowed up at an extraordinary rate`],
      x: `Kalimat pertama paragraf 2 adalah kalimat topik yang menyanggah anggapan bahwa kekeringan saja sudah cukup menjelaskan bencana. Kalimat-kalimat berikutnya menjelaskan pembajakan besar-besaran oleh petani, sehingga tujuan paragraf ini adalah menunjukkan peran manusia. A adalah isi paragraf 3. B hanya disebut sekilas sebagai alasan petani menanam lebih banyak, bukan tujuan paragraf. C adalah isi paragraf 1.`,
      t: `Tujuan paragraf hampir selalu terlihat pada kalimat pertama. Kata "however" di kalimat pertama menandakan penulis akan meluruskan atau menambah penjelasan.`,
    },
  },
  {
    n: 13, passage: 1, q: `It can be inferred from paragraph 2 that farmers who planted more land in the 1920s`,
    opts: [`unintentionally made the soil more vulnerable to wind`, `expected wheat prices to keep falling`, `were following advice from the federal government`, `had stopped using gasoline-powered tractors`],
    key: 'A',
    why: `Petani menanam lebih banyak demi pendapatan, tetapi akibatnya hampir tidak ada rumput yang tersisa untuk menahan tanah.`,
    more: {
      type: `Inferensi`,
      ev: [`many farmers responded by planting even more land in an effort to maintain their incomes`, `little of the original grass cover remained to anchor the soil`],
      x: `Tujuan petani adalah mempertahankan pendapatan ("to maintain their incomes"), bukan merusak tanah. Namun, kalimat terakhir paragraf menyatakan bahwa hampir tidak ada rumput yang tersisa untuk menahan tanah. Gabungan kedua fakta itu menghasilkan simpulan bahwa petani tanpa sengaja membuat tanah rentan terhadap angin. B salah karena justru harga jatuh membuat mereka menanam lebih banyak, bukan perkiraan harga akan terus jatuh. C salah karena pemerintah baru bertindak pada 1935. D bertentangan dengan disebutnya traktor sebagai pendorong pembajakan.`,
      t: `Inferensi yang baik menggabungkan dua kalimat: niat pelaku dan akibat yang terjadi. Kata "unintentionally" cocok jika niat dan akibat berbeda.`,
    },
  },
  {
    n: 14, passage: 1, q: `The word "anchor" in paragraph 2 is closest in meaning to`,
    opts: [`moisten`, `enrich`, `hold firmly`, `cover lightly`],
    key: 'C',
    why: `Rumus akar dalam paragraf yang sama disebut "held the soil in place", sehingga "anchor" berarti menahan dengan kuat.`,
    more: {
      type: `Kosakata`,
      ev: [`deep-rooted grasses that held the soil in place`, `little of the original grass cover remained to anchor the soil`],
      x: `Paragraf 2 lebih dahulu menjelaskan fungsi rumput berakar dalam, yaitu "held the soil in place". Kalimat terakhir mengulang gagasan itu dengan kata "anchor", sehingga maknanya adalah "hold firmly". A salah karena fungsi menjaga kelembapan dinyatakan dengan "retained moisture". B salah karena penyuburan tidak dibahas. D salah karena menutupi tipis tidak dapat mencegah tanah terbawa angin.`,
      t: `Cari sinonim yang sudah dipakai penulis di paragraf yang sama. Penulis sering mengulang gagasan dengan kata yang berbeda.`,
    },
  },
  {
    n: 15, passage: 1, q: `The word "they" in paragraph 3 refers to`,
    opts: [`storms`, `walls`, `barns`, `people`],
    key: 'D',
    why: `Yang mengikat tali agar tidak tersesat adalah orang-orang, sehingga "they" merujuk pada "people".`,
    more: {
      type: `Rujukan`,
      ev: [`forcing people to tie ropes between their houses and barns so that they would not become lost`],
      x: `"They" muncul dalam klausa tujuan "so that they would not become lost". Pihak yang dapat tersesat dan yang mengikat tali adalah "people". A dan B salah karena badai dan dinding debu tidak tersesat. C salah karena lumbung adalah benda tetap. Kata benda terdekat sebelum "they" adalah "barns", dan itulah jebakan soal ini.`,
      t: `Kata ganti dalam klausa tujuan (so that they ...) biasanya merujuk pada pelaku kalimat utama. Uji setiap pilihan: "barns would not become lost" tidak bermakna.`,
    },
  },
  {
    n: 16, passage: 1, q: `According to paragraph 3, what was dust pneumonia?`,
    opts: [`A disease of livestock caused by spoiled food`, `A breathing illness linked to the dust storms`, `The name given to the storm of April 14, 1935`, `An illness carried by migrants to California`],
    key: 'B',
    why: `Dust pneumonia adalah penyakit pernapasan yang meningkat tajam selama badai debu.`,
    more: {
      type: `Detail`,
      ev: [`doctors reported a sharp increase in a respiratory illness that came to be called dust pneumonia`],
      x: `Bacaan menyebut dust pneumonia sebagai "a respiratory illness". "Respiratory" diparafrasakan menjadi "breathing" pada pilihan B. A salah karena ternak mati akibat menghirup debu, bukan karena makanan basi. C salah karena badai 14 April 1935 dinamai Black Sunday. D salah karena penyakit ini tidak dikaitkan dengan migrasi.`,
      t: `Soal detail sering menguji sinonim teknis. Hafalkan pasangan yang sering keluar: respiratory = breathing, cardiac = heart, nutritional = food.`,
    },
  },
  {
    n: 17, passage: 1, q: `Why does the author mention the ropes tied between houses and barns?`,
    opts: [`To illustrate how completely the storms reduced visibility`, `To show how farmers protected their livestock from the wind`, `To explain how dust entered the houses`, `To describe a method used to measure the storms`],
    key: 'A',
    why: `Tali dipakai agar orang tidak tersesat, yang menunjukkan betapa gelapnya badai debu itu.`,
    more: {
      type: `Fungsi retoris`,
      ev: [`turning midday into darkness and forcing people to tie ropes between their houses and barns so that they would not become lost`],
      x: `Kalimat itu menyebut badai mengubah siang menjadi gelap, lalu menyebut tali sebagai cara orang agar tidak tersesat di jarak pendek antara rumah dan lumbung. Contoh ini menegaskan betapa parahnya jarak pandang yang hilang. B salah karena ternak tidak disebut dalam kalimat itu. C salah karena masuknya debu dijelaskan pada kalimat berikutnya dan tidak berkaitan dengan tali. D salah karena tidak ada pengukuran badai.`,
      t: `Contoh yang konkret dan mengejutkan biasanya dipakai untuk menggambarkan tingkat keparahan. Hubungkan contoh itu dengan kata sifat atau frasa di dekatnya, seperti "darkness".`,
    },
  },
  {
    n: 18, passage: 1, q: `It can be inferred from paragraph 4 that the term Okies`,
    opts: [`was first used by the migrants to describe themselves`, `referred only to people who had lived in Oklahoma`, `came to carry a negative meaning beyond its original reference`, `was introduced in novels written after the period`],
    key: 'C',
    why: `Istilah itu semula untuk pendatang dari Oklahoma, tetapi kemudian menjadi hinaan umum bagi pendatang miskin dari dataran itu.`,
    more: {
      type: `Inferensi`,
      ev: [`the name Okies, originally applied to migrants from Oklahoma, became a general insult for poor newcomers from the plains`],
      x: `Kata "originally" menunjukkan makna awal, sedangkan "became a general insult" menunjukkan perubahan makna menjadi lebih luas dan negatif. Pilihan C merangkum kedua perubahan itu. A salah karena istilah itu dipakai orang lain untuk menghina, bukan dipakai para migran sendiri. B hanya benar untuk makna awal. D salah karena novel disebut sebagai catatan penderitaan, bukan asal istilah.`,
      t: `Kata "originally" adalah sinyal perubahan. Cari kata kerja "became" sesudahnya untuk melihat makna barunya.`,
    },
  },
  {
    n: 19, passage: 1, q: `Which of the following is NOT mentioned in paragraph 5 as a practice encouraged by the Soil Conservation Service?`,
    opts: [`Contour plowing`, `Building irrigation canals`, `Crop rotation`, `Planting rows of trees`],
    key: 'B',
    why: `Saluran irigasi tidak disebut; tiga praktik lainnya tercantum langsung di paragraf 5.`,
    more: {
      type: `NOT/EXCEPT`,
      ev: [`contour plowing, crop rotation, and the planting of rows of trees to break the force of the wind`],
      x: `Paragraf 5 menyebut tiga praktik secara berurutan: contour plowing, crop rotation, dan penanaman barisan pohon. Ketiganya sesuai dengan pilihan A, C, dan D. Pembangunan saluran irigasi tidak disebut di bagian mana pun. Pengecoh B terasa masuk akal karena berkaitan dengan kekeringan, tetapi tidak didukung bacaan.`,
      t: `Untuk soal NOT, temukan daftar yang dipisahkan koma di paragraf itu, lalu coret pilihan yang cocok satu per satu. Jangan memilih berdasarkan logika umum.`,
    },
  },
  {
    n: 20, passage: 1, q: `Based on the final paragraph, which of the following would the author most likely expect if the plains suffered another long drought today?`,
    opts: [`Dust storms as large as those of the 1930s would certainly return.`, `Farmers would again leave the region in large numbers.`, `The Soil Conservation Service would be established for the first time.`, `Conservation practices would help prevent storms on the scale of the 1930s.`],
    key: 'D',
    why: `Penulis mengutip pendapat sejarawan bahwa metode konservasi mencegah badai sebesar tahun 1930-an pada kekeringan berikutnya.`,
    more: {
      type: `Penerapan`,
      ev: [`none has produced storms on the scale of the 1930s, a fact that many historians attribute to the conservation methods introduced during the crisis`],
      x: `Kalimat terakhir menyatakan bahwa kekeringan setelah 1930-an tidak menghasilkan badai sebesar itu, dan hal ini dikaitkan dengan metode konservasi. Jika pola itu diterapkan pada kekeringan baru, penulis kemungkinan memperkirakan konservasi kembali membantu mencegah badai besar. A bertentangan dengan pengalaman kekeringan sesudahnya. B tidak didukung paragraf 5. C salah karena lembaga itu sudah didirikan pada 1935.`,
      t: `Soal penerapan berbasis paragraf akhir biasanya mengikuti kesimpulan penulis. Cari kalimat yang menjelaskan apa yang terjadi "since then", lalu proyeksikan ke situasi baru.`,
    },
  },
];
