// Pembahasan panjang Structure & Written Expression Mock Test 2.
// s: kalimat lengkap; [[teks|label]] digarisbawahi dengan label. x: penjelasan. p: pola.
// ex: 5 contoh "kalimat | A | B | C | D | kunci" (Structure, ___ = bagian kosong)
//     atau "kalimat | A | B | C | D | kunci | salah → benar" (Written Expression).
export default {
  1: {
    s: `[[The Kentucky Derby|subjek]] [[is run|kata kerja pasif]] on the first Saturday in May at Churchill Downs.`,
    x: `Kalimat ini hanya berisi dua keterangan, yaitu "on the first Saturday in May" dan "at Churchill Downs", sehingga subjek dan kata kerja utama masih kosong. Pilihan B menyediakan keduanya: subjek "The Kentucky Derby" dan kata kerja pasif "is run", karena perlombaan itu diselenggarakan, bukan menyelenggarakan. A salah karena "For the running of the Kentucky Derby" hanya frasa preposisi tanpa kata kerja. C salah karena "To run" adalah infinitif sehingga tidak dapat menjadi kata kerja utama. D salah karena "When" mengubah bagian itu menjadi klausa keterangan yang tidak disertai klausa utama.`,
    p: `subjek + be + past participle + keterangan waktu + keterangan tempat`,
    t: `Jika kalimat hanya berisi keterangan (on, at, in), cari pilihan yang memuat subjek dan kata kerja berbentuk klausa utama. Coret pilihan yang diawali For, To, atau When karena ketiganya tidak membentuk klausa utama.`,
    ex: [
      `___ in the first week of July at Wimbledon. | For the tennis tournament | When the tennis tournament begins | The tennis tournament starts | To start the tennis tournament | C`,
      `___ on the fourth Thursday in November in the United States. | Thanksgiving is celebrated | For the celebration of Thanksgiving | To celebrate Thanksgiving | When Thanksgiving is celebrated | A`,
      `___ every February in the city of Rio de Janeiro. | For the famous carnival | To hold the carnival | When the carnival is held | The carnival is held | D`,
      `___ at the end of the school year in June. | After the graduation ceremony | The graduation ceremony takes place | To have the graduation ceremony | When the graduation ceremony takes place | B`,
      `___ on the last Friday of every month at the community center. | To hold the book club meeting | When the book club meets | The book club meets | For the meeting of the book club | C`,
    ],
  },
  2: {
    s: `According to [[the laws of|frasa nomina]] quantum mechanics, it is normally impossible to pinpoint the orbit of an electron bond to an atom.`,
    x: `Setelah preposisi "According to" harus ada kata benda atau frasa nomina sebagai objek. "The laws of" melengkapi frasa itu menjadi "the laws of quantum mechanics", dengan "quantum mechanics" sebagai objek "of". Klausa utama kalimat ini ada sesudah koma, yaitu "it is normally impossible". A salah karena "The related laws" menghasilkan "related laws quantum mechanics", yaitu dua frasa nomina yang menempel tanpa penghubung. B dan D salah karena "are related" dan "are relate" memasukkan kata kerja ke dalam frasa preposisi, dan D juga memakai bentuk kata kerja yang keliru.`,
    p: `According to + the + kata benda + of + kata benda`,
    t: `Setelah According to, Based on, Due to, atau In spite of, jangan pilih pilihan yang memuat kata kerja berbentuk klausa. Pilih frasa nomina yang diakhiri "of" jika kata benda berikutnya sudah ada di soal.`,
    ex: [
      `Due to ___ gravity, objects fall toward the ground at the same rate in a vacuum. | the law is of | the law of | the related law | the law relates | B`,
      `According to ___ traffic in this city, drivers must stop at every red light. | the rules are | the rules relate | the related rules | the rules of | D`,
      `Based on ___ evolution, all living species descended from common ancestors. | the theory of | the theory is | the theorized | the theory related | A`,
      `According to ___ the company, profits rose by ten percent last year. | the report is from | the reported | the report of | the report is | C`,
      `Under ___ physics, no object with mass can travel faster than light. | the law is of | the laws of | the lawful | the laws are | B`,
    ],
  },
  3: {
    s: `Chicago is home to more than 4 million [[people|kata benda]] [[speaking|frasa -ing]] as many as 54 languages and dialects.`,
    x: `Kalimat ini sudah lengkap sampai "Chicago is home to more than 4 million people", dengan "is" sebagai kata kerja utama. Bagian kosong harus menerangkan "people", sehingga yang dibutuhkan adalah klausa adjektiva atau bentuk ringkasnya. "Speaking" adalah bentuk ringkas dari "who speak", yaitu "people (who are) speaking as many as 54 languages". A dan C salah karena "Speak" dan "Spoke" menambahkan kata kerja kedua tanpa konjungsi atau kata penghubung. B salah karena "They speak" membentuk klausa baru tanpa penghubung, sehingga terjadi comma splice atau run-on.`,
    p: `kata benda + V-ing (klausa adjektiva aktif ringkas) + objek`,
    t: `Jika kalimat sudah memiliki kata kerja utama dan bagian kosong muncul tepat setelah kata benda, pilih bentuk V-ing atau V3. Pilih V-ing jika kata bendanya melakukan tindakan, dan coret pilihan yang berupa kata kerja finite atau "They + kata kerja".`,
    ex: [
      `Tokyo has a metropolitan area ___ more than 37 million residents. | housing | they house | houses | house | A`,
      `Brazil is home to a rainforest ___ thousands of species of trees. | contain | it contains | containing | contained | C`,
      `The museum displays many paintings ___ the daily life of ordinary people. | depict | they depict | depicted | depicting | D`,
      `Scientists study birds ___ thousands of kilometers every year. | migrate | migrating | they migrate | migrated | B`,
      `The company employs over 3,000 workers ___ in factories across Asia. | working | they work | works | worked | A`,
    ],
  },
  4: {
    s: `When Mexico ceded California to the United States in 1848, signers of the treatry did not know [[that gold|klausa nomina]] had been discovered there.`,
    x: `Klausa utama kalimat ini adalah "signers of the treatry did not know", dan kata kerja "know" membutuhkan objek. Objek itu berupa klausa nomina yang diawali "that" dan memiliki subjek serta kata kerja sendiri, yaitu "that gold had been discovered there". A salah karena "Golden" adalah adjektiva dan tidak dapat menjadi subjek. B dan D salah karena "with" adalah preposisi yang tidak dapat membuka klausa nomina dan memutus hubungan antara "know" dan objeknya. Kata "treatry" pada soal adalah salah ketik untuk "treaty" dan tidak memengaruhi jawaban.`,
    p: `kata kerja (know/learn/realize) + that + subjek + kata kerja`,
    t: `Setelah kata kerja pikiran seperti know, learn, discover, atau realize, cari "that + subjek". Coret pilihan yang diawali preposisi (with, of, in) atau adjektiva karena keduanya tidak membentuk klausa.`,
    ex: [
      `Few people knew ___ would become the largest city in the region. | that with the village | the village of | in the village | that the village | D`,
      `The investigators discovered ___ had been stolen from the safe. | the money in | that money | with money | money that is | B`,
      `The doctor explained ___ caused most cases of the disease. | that a virus | a virus which is | about a virus | with a virus | A`,
      `Early settlers did not realize ___ would be so severe. | the winter in | with the winter | that the winter | the winter is | C`,
      `Reporters learned ___ had been signed in secret. | with a treaty | a treaty which is | treaty | that a treaty | D`,
    ],
  },
  5: {
    s: `Rubber came to the attention of Europeans [[after|konjungsi]] [[explorers|subjek]] found Native Americans using it.`,
    x: `Bagian kalimat sebelum bagian kosong sudah lengkap: "Rubber came to the attention of Europeans". Bagian sesudahnya, "found Native Americans using it", adalah kata kerja yang masih membutuhkan subjek dan penghubung. "After explorers" memberikan keduanya, yaitu konjungsi "after" dan subjek jamak "explorers" untuk kata kerja "found". A salah karena "Explorer" tunggal tanpa artikel dan tidak ada konjungsi yang menghubungkan dua klausa. C salah karena "When explored" tidak memiliki subjek dan "explored" menjadi kata kerja pasif yang tidak cocok dengan "found". D salah karena "they" menjadi subjek ganda, yaitu "explorers they".`,
    p: `klausa utama + konjungsi (after/when/because) + subjek + kata kerja`,
    t: `Jika sesudah bagian kosong langsung ada kata kerja (found), kebutuhan satu-satunya adalah subjek ditambah penghubung. Coret pilihan yang memuat subjek ganda (explorers they) atau yang tidak memiliki subjek sama sekali.`,
    ex: [
      `Cotton production increased dramatically ___ invented a machine to remove its seeds. | inventors | after inventors they | after inventors | when invented | C`,
      `The city was rebuilt ___ destroyed the old harbor. | after a storm | storm | when destroyed | after a storm it | A`,
      `Prices fell sharply ___ increased the supply of grain. | farmer | since farmers they | when increased | when farmers | D`,
      `Coffee became popular in Europe ___ brought it from the Middle East. | merchant | after merchants | when brought | after merchants they | B`,
      `Tourism grew quickly in the region ___ built a new airport. | tourist | because built | after officials | officials they | C`,
    ],
  },
  6: {
    s: `Most asteroids are located in [[what is called|klausa nomina]] the asteroid belt.`,
    x: `Kalimat ini membutuhkan objek bagi preposisi "in", dan bagian kosong bersama "called the asteroid belt" harus membentuk klausa nomina. "What is called the asteroid belt" berarti "sesuatu yang disebut sabuk asteroid", dengan "what" sebagai subjek dan "is called" sebagai kata kerja pasif. B salah karena "What is in" menambahkan "in" sehingga "called" tidak memiliki hubungan yang jelas dan preposisi menjadi dobel. C dan D salah karena kata kerja "Is" berada di awal sehingga membentuk pola pertanyaan, padahal bagian ini bukan kalimat tanya.`,
    p: `preposisi + what + is/are + past participle + kata benda`,
    t: `Setelah preposisi, kata kerja tidak boleh berada di awal. Jika bagian sesudahnya diawali past participle seperti "called" atau "known", pilih "what is" sebagai pembuka klausa nomina.`,
    ex: [
      `The tallest peaks of the Himalayas are in ___ the Roof of the World. | what called | what is called | is what called | it is called | B`,
      `Many fish live in ___ the twilight zone, where little sunlight reaches. | it is known as | is what known as | what known as | what is known as | D`,
      `The region became famous for ___ the Silicon Valley. | what is now called | it is now called | is what now called | what now called | A`,
      `Iceland sits on ___ the Mid-Atlantic Ridge. | it is known as | is what known as | what is known as | what known as | C`,
      `Scientists measured the temperature in ___ the greenhouse effect. | which called | what is called | is what called | that is called | B`,
    ],
  },
  7: {
    s: `About three-fourth of the books published in the United States are put out by publishers [[located|past participle]] in New York City.`,
    x: `Kalimat ini sudah memiliki subjek "three-fourth of the books" dan kata kerja "are put out". Bagian kosong harus menerangkan "publishers", sehingga yang dibutuhkan adalah klausa adjektiva ringkas. "Located" adalah bentuk ringkas dari "that are located", yaitu pasif karena penerbit itu berkedudukan di New York, bukan menempatkan sesuatu. A salah karena "Locates" menambahkan kata kerja finite kedua tanpa penghubung. C dan D salah karena "They locate" dan "They are located" membentuk klausa baru tanpa penghubung, yaitu "that" atau "which".`,
    p: `kata benda + past participle (klausa adjektiva pasif ringkas) + keterangan tempat`,
    t: `Pilih V3 jika kata benda sebelumnya tidak melakukan tindakan, misalnya "publishers located in", "books written by", atau "students named". Coret pilihan yang diawali They karena pronomina semacam itu tidak dapat menyambung dua klausa tanpa penghubung.`,
    ex: [
      `Many of the best universities are in cities ___ near the coast. | situates | situate | situated | they are situated | C`,
      `The report was written by scientists ___ at the national laboratory. | employed | they employ | employs | they are employed | A`,
      `Most of the wheat sold in the region comes from farms ___ in the northern valleys. | locate | they locate | locates | located | D`,
      `The award was given to a student ___ Maria Lopez. | name | named | names | she is named | B`,
      `The books ___ in this library are available for loan. | store | stores | stored | they are stored | C`,
    ],
  },
  8: {
    s: `The physical phenomenon [[that plant roots|klausa adjektiva]] use to obtain water from the soil [[is|kata kerja utama]] osmosis.`,
    x: `Subjek kalimat ini adalah "The physical phenomenon" dan kata kerja utamanya adalah "is". Bagian "use to obtain water from the soil" adalah kata kerja yang menerangkan subjek itu, sehingga bagian kosong harus berupa klausa adjektiva. "That plant roots" melengkapinya menjadi "that plant roots use", dengan "that" sebagai objek dan "plant roots" sebagai subjek klausa itu. A salah karena "Plants have roots" menambahkan kata kerja lain tanpa penghubung. C salah karena "What" tidak dapat menerangkan kata benda yang mendahuluinya. D salah karena "Plants are rooted" memasukkan kata kerja yang tidak cocok dengan "use".`,
    p: `kata benda + that + subjek + kata kerja + ... + kata kerja utama`,
    t: `Hitung kata kerjanya. Setelah kata benda subjek ada kata kerja "use" tanpa subjek, maka dibutuhkan "that + subjek". Pilihan yang memuat "have" atau "are" menambah kata kerja ekstra dan bisa dicoret.`,
    ex: [
      `The chemical process ___ to make food is photosynthesis. | that green plants use | green plants use it | what green plants use | is used by green plants | A`,
      `The tool ___ to measure air pressure is called a barometer. | meteorologists use it | what meteorologists use | is what meteorologists use | that meteorologists use | D`,
      `The vitamin ___ to absorb calcium is vitamin D. | what the body needs | that the body needs | the body needs it | needs the body | B`,
      `The language ___ in Brazil is Portuguese. | that most people speak it | most people are spoken | that most people speak | what most people speak | C`,
      `The metal ___ to make wires is copper. | that engineers usually choose | engineers choose it | what engineers choose | choose engineers | A`,
    ],
  },
  9: {
    s: `More books have been written about the Civil War [[than about|pembanding paralel]] any other war in history.`,
    x: `Kalimat ini membandingkan dua hal dengan pola "more ... than". Karena bagian pertama berbunyi "about the Civil War", bagian kedua harus sejajar, yaitu "than about any other war". D memenuhi pola itu dengan "than" sebagai kata pembanding dan "about" sebagai preposisi yang diulang. A salah karena "That there is" membuka klausa yang tidak berhubungan dengan perbandingan. B salah karena "About" tidak dapat menjadi kata pembanding. C salah karena "Of" tidak dapat dipakai sesudah "more", dan perbandingan dengan "more" selalu memakai "than".`,
    p: `more + kata benda + ... + than + preposisi yang sama + pembanding`,
    t: `Lihat kata "more" atau komparatif lain di awal kalimat. Langsung cari "than", lalu pilih pilihan yang mengulang preposisi di bagian pertama agar paralel.`,
    ex: [
      `More people live in cities today ___ in the countryside. | that | than | then | as | B`,
      `Water covers more of the Earth's surface ___ land does. | that | then | from | than | D`,
      `The new bridge is wider ___ the old one. | than | that | then | to | A`,
      `Mercury has a shorter year ___ any other planet in the solar system. | that of | then | than that of | of | C`,
      `Fewer students enrolled in the course this year ___ last year. | that | than | then | from | B`,
    ],
  },
  10: {
    s: `A sheet of clear glass, [[when backed|klausa keterangan ringkas]] with a film or metal, results in a luminously clear mirror.`,
    x: `Kalimat ini sudah memiliki subjek "A sheet of clear glass" dan kata kerja utama "results". Bagian di antara dua koma hanya boleh berupa keterangan, bukan klausa baru. "When backed" adalah bentuk ringkas dari "when it is backed", dengan subjek dan "is" dihilangkan karena subjeknya sama dengan subjek utama. B dan C salah karena "It is backed" dan "Is backed" menambahkan klausa finite tanpa penghubung. D salah karena "When is it backed" memakai susunan kalimat tanya di dalam kalimat pernyataan.`,
    p: `subjek, + when/if/while + V3 atau V-ing + keterangan, + kata kerja utama`,
    t: `Jika bagian kosong berada di antara dua koma dan kalimat sudah punya kata kerja utama, pilih penghubung + V3 atau V-ing (when backed, if heated). Coret pilihan yang memuat subjek atau kata kerja finite lengkap tanpa penghubung.`,
    ex: [
      `Copper wire, ___ to a battery, can produce a magnetic field. | it is connected | when connected | is connected | when is it connected | B`,
      `Sugar, ___ with water, dissolves quickly. | when mixed | it is mixed | is mixed | when is it mixed | A`,
      `Milk, ___ at room temperature, spoils within hours. | it is left | is left | when is it left | when left | D`,
      `A seed, ___ in warm, moist soil, begins to sprout. | it is planted | is planted | if planted | if is it planted | C`,
      `Plants, ___ in dim light, grow tall and thin. | they are grown | when grown | are grown | when is it grown | B`,
    ],
  },
  11: {
    s: `The Liberty Bell, [[which now has|klausa adjektiva nonrestriktif]] its own pavilion on Independence Mall, [[hung|kata kerja utama]] for nearly a century at Independence Hall.`,
    x: `Subjek kalimat ini adalah "The Liberty Bell" dan kata kerja utamanya adalah "hung". Bagian di antara dua koma adalah informasi tambahan tentang lonceng itu, sehingga harus berupa klausa adjektiva nonrestriktif yang diawali "which". D benar karena "which now has its own pavilion" memiliki kata kerja "has" dan objek "its own pavilion". A salah karena "that" tidak dapat dipakai sesudah koma pada klausa nonrestriktif. B salah karena "Now has" tidak memiliki kata penghubung. C salah karena "When does it have" memakai susunan kalimat tanya.`,
    p: `subjek, + which + kata kerja + objek, + kata kerja utama`,
    t: `Jika ada koma sebelum dan sesudah bagian kosong, pilih "which" atau "who", bukan "that". Setelah itu pastikan hanya ada satu kata kerja utama di luar koma.`,
    ex: [
      `The Eiffel Tower, ___ over a million visitors a year, was built for the 1889 World's Fair. | that attracts | attracts | when it attracts | which attracts | D`,
      `Mount Everest, ___ on the border of Nepal and China, is the highest mountain on Earth. | which stands | that stands | stands | when it stands | A`,
      `The Nile, ___ through eleven countries, is the longest river in Africa. | that flows | flows | which flows | it flows | C`,
      `Harvard University, ___ its own museums and libraries, was founded in 1636. | that has | which has | has | when does it have | B`,
      `Lake Titicaca, ___ high in the Andes, is the largest lake in South America. | that lies | it lies | lies | which lies | D`,
    ],
  },
  12: {
    s: `Not until about 8.000 years ago [[did|auxiliary inversi]] [[bronze tools for weapons|subjek]] come into use.`,
    x: `Kalimat ini diawali ungkapan negatif "Not until about 8.000 years ago". Ungkapan seperti itu mengharuskan inversi, yaitu auxiliary diletakkan sebelum subjek, sehingga bentuknya "did + subjek + kata kerja dasar". D memenuhinya: "did" disusul subjek "bronze tools for weapons" dan kata kerja dasar "come". A salah karena tidak memiliki auxiliary. B salah karena "have" tidak dibalik dan tidak cocok dengan "come" pada lampau. C salah karena "were to" tidak membentuk inversi dan tidak cocok dengan "come".`,
    p: `Not until + keterangan waktu + auxiliary + subjek + kata kerja dasar`,
    t: `Setiap kali kalimat dimulai dengan Not until, Never, Rarely, atau Only after, carilah auxiliary yang mendahului subjek. Coret pilihan yang mengurutkan subjek lebih dahulu sebelum kata kerja.`,
    ex: [
      `Not until the 1800s ___ widely available to ordinary families. | electricity was | did electricity become | electricity became | became electricity | B`,
      `Not until the invention of the printing press ___ widely across Europe. | books spread | spread books | books did spread | did books spread | D`,
      `Not until 1969 ___ on the Moon. | did humans walk | humans walked | walked humans | humans did walk | A`,
      `Not until the final exam ended ___ relaxed. | the students felt | felt the students | did the students feel | the students did feel | C`,
      `Not until the nineteenth century ___ the cause of the disease. | scientists identified | did scientists identify | identified scientists | scientists did identify | B`,
    ],
  },
  13: {
    s: `The state of Michigan can rightfully claim to be a "Water Wonderland" [[in that it|konjungsi + subjek]] gas a 3,121-mile shoreline.`,
    x: `Bagian sebelum bagian kosong sudah merupakan klausa lengkap, dan bagian sesudahnya membutuhkan subjek serta penghubung. "In that it" berarti "karena", dengan "it" sebagai subjek bagi kata kerja "has" (tertulis "gas" di soal, yang merupakan salah ketik). A salah karena "Because" tidak disertai subjek sehingga kata kerja tidak memiliki subjek. B salah karena "That" tidak memiliki subjek dan tidak bermakna sebab. D salah karena "That it" tidak memberi alasan dan tidak cocok dengan "claim to be".`,
    p: `klausa utama + in that + subjek + kata kerja (karena)`,
    t: `Perhatikan kata kerja sesudah bagian kosong, lalu pastikan subjeknya ada. Pilihan yang diakhiri dengan "it" lebih mungkin benar, dan "in that" yang bermakna "karena" selalu disertai subjek.`,
    ex: [
      `The Nile is unique among rivers ___ flows northward for thousands of kilometers. | because | that | in that it | that it | C`,
      `English is difficult to master ___ has many irregular verbs. | in that it | because | that | that it | A`,
      `The island is remarkable ___ has no native land mammals. | Because | That | In that | In that it | D`,
      `Whales are classified as mammals ___ breathe air and nurse their young. | because | in that they | that | in that | B`,
      `The contract is invalid ___ was never signed by both parties. | because | that it | in that it | that | C`,
    ],
  },
  14: {
    s: `[[The thicker the|komparatif + the]] glacial sediment, [[the moister|komparatif + the]] the surface soil becomes.`,
    x: `Kalimat ini memakai pola "the + komparatif ..., the + komparatif ...", yang menyatakan bahwa dua perubahan terjadi bersama-sama. Bagian kedua sudah ada, yaitu "the moister the surface soil becomes", sehingga bagian pertama harus berpola sama: "The thicker the glacial sediment". A salah karena "It is thicker" membentuk klausa biasa. B salah karena "In the thick" adalah frasa preposisi dengan adjektiva bentuk dasar. D salah karena "The thick" tidak memakai bentuk komparatif.`,
    p: `The + komparatif + the + kata benda, the + komparatif + the + subjek + kata kerja`,
    t: `Jika ada "the + komparatif" di bagian kedua, bagian pertama harus berpola sama. Cari pilihan dengan "The ... er the" atau "The more ... the".`,
    ex: [
      `___ altitude, the colder the air becomes. | It is higher | In the high | The higher the | The high | C`,
      `___ temperature, the faster the reaction occurs. | The higher the | It is higher | In the high | The high | A`,
      `___ price, the fewer customers will buy the product. | It is higher | The high | In the high | The higher the | D`,
      `___ the light, the more rapidly the plant grows. | The bright | The brighter | Brighter is | It is brighter | B`,
      `___ you practice, the better you become. | The more | More | It is more | The most | A`,
    ],
  },
  15: {
    s: `[[Were|inversi kondisional]] [[large sections of a wheel|subjek]] cut away, the wheel could be strengthened with struts or crossbars.`,
    x: `Kalimat ini berisi klausa kondisional tanpa "if", yaitu "cut away, the wheel could be strengthened". Pada kondisional tanpa "if", auxiliary diletakkan sebelum subjek, sehingga "If large sections of a wheel were cut away" menjadi "Were large sections of a wheel cut away". A memenuhi pola itu dengan "Were" disusul subjek dan "cut away" sebagai bentuk pasif. B salah karena tidak ada kata kerja bantu. C salah karena "were" berada sesudah subjek, bukan sebelumnya, sehingga tidak ada inversi. D salah karena "to" tidak membentuk klausa kondisional yang lengkap.`,
    p: `Were + subjek + past participle, + would/could + kata kerja dasar`,
    t: `Jika kalimat diawali "Were", "Had", atau "Should" tanpa "if", pilihlah yang auxiliary-nya mendahului subjek. Coret pilihan yang mengurutkan subjek lebih dahulu atau yang tidak memiliki kata kerja bantu.`,
    ex: [
      `___ removed, the bridge would collapse. | The support beams | Were the support beams | The support beams were | If were the support beams | B`,
      `___ exposed to direct sunlight, the paint would fade quickly. | The walls | The walls were | If the walls | Were the walls | D`,
      `___ more water available, the desert could support crops. | Were there | There were | If were there | There are | A`,
      `___ to leave early, the passengers would miss the connecting flight. | The passengers were | If the passengers | Were the passengers | The passengers | C`,
      `___ built on higher ground, the village would be safe from floods. | The village was | Were the village | If the village | The village | B`,
    ],
  },
  16: {
    "s": "Various chemical [[elements|nomina jamak]] have more than one isotope.",
    "x": "\"Various\" menunjukkan beberapa unsur, sehingga \"element\" harus menjadi \"elements\". \"Chemical\" menerangkan jenis unsur dan tidak berubah bentuk. \"One\" merupakan bagian dari \"more than one\". Frasa tersebut diikuti \"isotope\" dalam bentuk tunggal.",
    "p": "various + nomina terhitung jamak",
    "t": "Cari akhiran jamak pada nomina setelah \"various\". Pisahkan frasa \"more than one\" karena frasa itu menentukan bentuk nomina yang berbeda.",
    "ex": [
      "Various sample were collected from the stream. | Various | sample | from | stream | B | sample → samples",
      "The archive holds various letter written during the war. | archive | letter | during | war | B | letter → letters",
      "We compared several records from various region yesterday. | compared | several | region | yesterday | C | region → regions",
      "The guide describes typical habitats for various bird population. | guide | typical | various | population | D | population → populations",
      "Site of various sizes were included in the final survey. | Site | included | final | survey | A | Site → Sites"
    ]
  },
  17: {
    "s": "Top management must [[take|kata kerja dasar]] a hard look at its current product lines to see if resources can be reallocated.",
    "x": "\"Must\" diikuti kata kerja dasar \"take\", sehingga \"took\" harus diganti. \"Look\" adalah nomina dalam idiom \"take a hard look at\". \"Its\" merujuk pada manajemen sebagai satu kesatuan. \"Product\" berfungsi sebagai pewatas nomina \"lines\".",
    "p": "modal + kata kerja dasar",
    "t": "Setelah \"must\", uji bentuk kata kerja dengan pola \"must do\". Penanda waktu pada kalimat tidak mengubah bentuk dasar sesudah modal.",
    "ex": [
      "The crew must inspected the roof before the storm. | inspected | roof | before | storm | A | inspected → inspect",
      "Applicants should attached a copy of their diploma. | Applicants | attached | copy | diploma | B | attached → attach",
      "The lab might soon needed a larger freezer. | lab | soon | needed | larger | C | needed → need",
      "We now know that the engine can ran on batteries. | now | know | engine | ran | D | ran → run",
      "For safety, visitors must wore helmets inside. | safety | wore | helmets | inside | B | wore → wear"
    ]
  },
  18: {
    "s": "Today, the glaciers of the world [[occupy|kata kerja untuk subjek jamak]] about 10 percent of the Earth's surface.",
    "x": "Subjeknya adalah \"the glaciers of the world\", dengan inti jamak \"glaciers\". Karena itu, \"occupies\" harus menjadi \"occupy\". \"Today\" memberi keterangan waktu. \"About\" menyatakan perkiraan dan \"percent\" merupakan bentuk yang tepat setelah angka.",
    "p": "subjek jamak + of + pewatas + kata kerja jamak",
    "t": "Tutup sementara frasa \"of the world\". Bacalah \"the glaciers occupy\" untuk memeriksa kecocokan subjek dan kata kerja.",
    "ex": [
      "The windows of the old library faces the park. | windows | library | faces | park | C | faces → face",
      "The causes of this illness remains a matter of debate. | causes | remains | matter | debate | B | remains → remain",
      "The labels attached to the jars describes their contents. | labels | attached | jars | describes | D | describes → describe",
      "Does the speakers in the hall work? | Does | speakers | hall | work | A | Does → Do",
      "The keys to the side doors belongs to the manager. | keys | doors | belongs | manager | C | belongs → belong"
    ]
  },
  19: {
    "s": "Polystyrene comes in both a hard f[[and|konjungsi pasangan both]]m or a lightweight foam.",
    "x": "\"Both\" memasangkan dua bentuk polistirena. Penghubung yang melengkapi pasangan itu adalah \"and\". \"Comes\" sesuai dengan subjek tunggal \"Polystyrene\". \"Hard\" menerangkan \"form\" dan \"foam\" adalah nomina dalam unsur kedua.",
    "p": "both + unsur pertama + and + unsur kedua",
    "t": "Lingkari \"both\", lalu cari penghubung di antara dua unsur yang disejajarkan. Ganti \"or\" dengan \"and\" jika unsur pertama sudah didahului \"both\".",
    "ex": [
      "The fund supports both research or training programs. | fund | research | or | programs | C | or → and",
      "Both rain but wind delayed the ferry. | rain | but | delayed | ferry | B | but → and",
      "The test measures both speed nor accuracy. | test | both | speed | nor | D | nor → and",
      "Both steam or hot water flow through the pipes. | steam | or | flow | pipes | B | or → and",
      "She collected both local maps or newspaper reports. | collected | both | maps | or | D | or → and"
    ]
  },
  20: {
    "s": "Although the bow and arrow were first invented in the Mesol[[they|pronomina subjek jamak]]hic Period, it continued to be used for hunting in the early Neolithic Period.",
    "x": "\"The bow and arrow\" adalah anteseden jamak, sehingga subjek di klausa utama harus \"they\". \"First invented\" tepat di dalam bentuk pasif \"were first invented\". \"Be used\" membentuk infinitif pasif setelah \"to\". \"Hunting\" adalah bentuk yang tepat setelah preposisi \"for\".",
    "p": "anteseden jamak + they",
    "t": "Cari anteseden pronomina setelah koma. Bentuk \"were\" di klausa pertama menegaskan bahwa \"the bow and arrow\" diperlakukan sebagai jamak.",
    "ex": [
      "The two manuscripts were damaged, but it could still be read. | two | it | still | read | B | it → they",
      "It were stored separately because the two samples contained different minerals. | It | separately | samples | different | A | It → They",
      "Although the plates cracked, the curator found that it could be repaired. | cracked | found | it | repaired | C | it → they",
      "The engineers tested the gears twice to ensure that it would mesh. | engineers | twice | ensure | it | D | it → they",
      "The windows were sealed before it were painted blue. | were | it | painted | blue | B | it → they"
    ]
  },
  21: {
    "s": "An understanding of latent heat became [[important|adjektiva pelengkap subjek]] in the improvement of the steam engine.",
    "x": "\"Became\" menghubungkan subjek dengan sifat yang diperolehnya. Bentuk adjektiva \"important\" diperlukan untuk menjelaskan pentingnya pemahaman itu. \"An\" sesuai dengan bunyi awal \"understanding\". \"Improvement\" merupakan nomina yang tepat setelah \"the\".",
    "p": "subjek + become + adjektiva",
    "t": "Uji kata setelah \"became\" dengan mengganti \"became\" sementara menjadi \"was\". Jika bagian itu menyatakan sifat subjek, pakailah bentuk adjektiva.",
    "ex": [
      "The problem became seriously after weeks of rain. | problem | seriously | weeks | rain | B | seriously → serious",
      "The roads grew steadily dangerously after dark. | roads | steadily | dangerously | dark | C | dangerously → dangerous",
      "The route became increasingly difficultly to follow at night. | increasingly | difficultly | follow | night | B | difficultly → difficult",
      "As demand rose, the service became expensively. | demand | service | became | expensively | D | expensively → expensive",
      "Unusually low temperatures made the lake freeze, and the roads became icily by dawn. | Unusually | lake | icily | dawn | C | icily → icy"
    ]
  },
  22: {
    "s": "Only a few [[minerals|nomina jamak setelah a few]] can resist weathering by rain water, which is a weak acid.",
    "x": "\"A few\" menunjukkan sejumlah mineral yang dapat dihitung, sehingga bentuknya \"minerals\". \"Only\" membatasi jumlah itu. \"Resist\" benar sebagai bentuk dasar setelah \"can\". \"Which is\" memperkenalkan klausa tambahan tentang air hujan.",
    "p": "a few + nomina terhitung jamak",
    "t": "Baca \"a few\" sebagai \"beberapa\". Bedakan dengan \"a little\" yang digunakan sebelum nomina tak terhitung.",
    "ex": [
      "A few visitor waited by the gate at noon. | visitor | waited | gate | noon | A | visitor → visitors",
      "The plate held a few berry from the garden outside. | plate | berry | garden | outside | B | berry → berries",
      "The team found a few crack in the wall. | team | found | crack | wall | C | crack → cracks",
      "We found evidence of only a few error. | found | evidence | only | error | D | error → errors",
      "The guide kept a few copy of the map in her bag. | guide | copy | map | bag | B | copy → copies"
    ]
  },
  23: {
    "s": "The Stanley brothers built their first small steam car in 1897, and 200 were [[sold|past participle dalam pasif]] by the end of the first year.",
    "x": "Bilangan \"200\" merujuk pada mobil yang dijual, sehingga \"were sell\" harus menjadi \"were sold\". \"Were\" sesuai dengan jumlah jamak. \"Built\" adalah bentuk lampau yang tepat untuk peristiwa pada 1897. \"Their\" menyatakan kepemilikan Stanley bersaudara.",
    "p": "be + past participle",
    "t": "Tentukan apakah subjek menjual barang atau justru dijual. Apabila barang menjadi subjek dan ada \"were\", pilih bentuk ketiga kata kerja.",
    "ex": [
      "The letters were send before the deadline. | letters | send | before | deadline | B | send → sent",
      "The old bridge was finally rebuild in May. | old | finally | rebuild | May | C | rebuild → rebuilt",
      "The workers left after every box was seal. | workers | left | box | seal | D | seal → sealed",
      "Write in pencil, the notes were hard to read. | Write | notes | hard | read | A | Write → Written",
      "The paintings had been steal long before the alarm. | paintings | steal | before | alarm | B | steal → stolen"
    ]
  },
  24: {
    "s": "All of the Great Lakes [[are|kata kerja untuk subjek jamak]] in the United States and Canada except Lake Michigan, which is entirely in the United States.",
    "x": "\"All of the Great Lakes\" merujuk pada beberapa danau, sehingga kata kerja utamanya \"are\". \"Except\" memperkenalkan pengecualian. \"Which\" mengacu pada Lake Michigan saja, sehingga \"is\" di klausa itu benar. \"Entirely\" menjelaskan posisi danau tersebut.",
    "p": "all of + nomina jamak + are",
    "t": "Lihat kata setelah \"all of\" untuk menentukan jumlah subjek. Pisahkan \"which is\" karena klausa itu hanya menerangkan Lake Michigan.",
    "ex": [
      "All of the reports is stored in one folder. | reports | is | one | folder | B | is → are",
      "All of the chairs was moved outside. | All | chairs | was | outside | C | was → were",
      "Yesterday, all of the witnesses arrived and was interviewed. | Yesterday | witnesses | arrived | was | D | was → were",
      "Is all of the equipment cases ready for pickup? | Is | equipment cases | ready | pickup | A | Is → Are",
      "All of the files has already been copied. | files | has | already | copied | B | has → have"
    ]
  },
  25: {
    "s": "Kangaroos sometimes rest or groom [[their|penentu posesif]]selves while they are sitting on them hind legs.",
    "x": "\"Them\" adalah pronomina objek dan tidak dapat menentukan \"hind legs\". \"Their\" menyatakan bahwa kaki itu milik kanguru. \"Rest or groom\" menghubungkan dua kata kerja yang sejajar. \"Themselves\" mengacu kembali pada kanguru dan \"legs\" tepat dalam bentuk jamak.",
    "p": "their + frasa nomina",
    "t": "Cari nomina tepat setelah pronomina. Jika maknanya kaki milik kanguru, gunakan penentu posesif sebelum \"hind legs\".",
    "ex": [
      "The cats cleaned them paws after dinner. | cats | them | paws | dinner | B | them → their",
      "Them permits remained valid for two years. | Them | valid | two | years | A | Them → Their",
      "The runners left them bags outside. | runners | left | them | outside | C | them → their",
      "Several artists displayed them drawings. | Several | artists | displayed | them | D | them → their",
      "We asked the students to submit them forms. | asked | students | them | forms | C | them → their"
    ]
  },
  26: {
    "s": "Despite the turmoil of the Civil War, the [[relatively|adverbia penerang adjektiva]] new game of \"base-ball\" attracted great numbers of spectators.",
    "x": "\"New\" menerangkan \"game\", sedangkan \"relatively\" menyatakan derajat kebaruannya. \"Despite\" tepat sebelum frasa nomina yang menyatakan pertentangan. \"Attracted\" adalah bentuk lampau. \"Numbers\" tepat dalam ungkapan \"great numbers of spectators\".",
    "p": "adverbia derajat + adjektiva + nomina",
    "t": "Baca \"new game\" sebagai satuan. Kata sebelumnya menjelaskan seberapa baru permainan itu, sehingga diperlukan adverbia.",
    "ex": [
      "The walls were unusual thick near the entrance. | walls | unusual | near | entrance | B | unusual → unusually",
      "The team found a surprising simple solution yesterday. | team | surprising | solution | yesterday | B | surprising → surprisingly",
      "The vault was built on relative soft soil. | vault | built | relative | soil | C | relative → relatively",
      "The guide described the trail as remarkable steep. | guide | described | trail | remarkable | D | remarkable → remarkably",
      "Extreme narrow roads connect the villages. | Extreme | roads | connect | villages | A | Extreme → Extremely"
    ]
  },
  27: {
    "s": "Anyone who takes the Rorschach test for personality [[is asked|kata kerja pasif untuk anyone]] to interpret a series of inkblots.",
    "x": "\"Anyone\" merupakan pronomina tak tentu yang diperlakukan sebagai tunggal. Klausa relatif di tengah tidak mengubah jumlah subjek utama, sehingga bentuknya \"is asked\". \"Who\" merujuk pada orang dan \"takes\" sesuai dengan \"anyone\". \"Series\" dapat berfungsi sebagai nomina tunggal setelah \"a\".",
    "p": "anyone + klausa relatif + is + past participle",
    "t": "Sisihkan \"who takes the Rorschach test for personality\". Cocokkan \"anyone\" langsung dengan \"is asked\".",
    "ex": [
      "Anyone who applies are invited to attend an interview. | applies | are invited | attend | interview | B | are invited → is invited",
      "Anyone who qualifies are given a pass. | Anyone | qualifies | are given | pass | C | are given → is given",
      "Are anyone who misses the deadline still eligible? | Are | misses | deadline | eligible | A | Are → Is",
      "The rules state that anyone who is absent are excused. | rules | state | anyone | are excused | D | are excused → is excused",
      "Anyone who joins the group are asked to register. | Anyone | joins | are asked | register | C | are asked → is asked"
    ]
  },
  28: {
    "s": "Alexander Hamilton's financial program included a central bank to serve the Treasury, provide a depository for public money, and [[regulate|kata kerja dasar ketiga dalam deret]] the currency.",
    "x": "Frasa tujuan menyebut tiga fungsi bank: melayani, menyediakan, dan mengatur. Dua fungsi pertama menggunakan kata kerja dasar, sehingga \"regulation of\" harus menjadi \"regulate\". \"Included\" adalah predikat klausa utama. \"Central\" menerangkan \"bank\" dan \"currency\" adalah objek \"regulate\".",
    "p": "to + V1 + objek, V1 + objek, and V1 + objek",
    "t": "Ulangi \"to\" sebelum tiap unsur: \"to serve\", \"to provide\", dan \"to regulate\". Bentuk yang tidak cocok dengan \"to\" harus ditinjau.",
    "ex": [
      "The crew stopped to rest, eat, and a check of the equipment. | crew | rest | a check of | equipment | C | a check of → check",
      "To prepare, check the log, a review of the forms, and call the office. | prepare | check | a review of | office | C | a review of → review",
      "Collecting of samples, label them, and store them before noon. | Collecting of | store | before | noon | A | Collecting of → Collect",
      "We came to observe, record, and analysis of the results. | came | observe | record | analysis of | D | analysis of → analyze",
      "The plan aims to reduce waste and an improvement of public services. | aims | an improvement of | public | services | B | an improvement of → improve"
    ]
  },
  29: {
    "s": "In 1890, the city of Pasadena [[started|simple past]] sponsorship of the Tournament of Roses Parade on New Year's morning.",
    "x": "\"In 1890\" menempatkan peristiwa pada tahun tertentu yang sudah lewat, sehingga \"has started\" harus menjadi \"started\". \"Sponsorship\" merupakan objek \"started\". \"On\" tepat sebelum keterangan hari atau tanggal. \"Morning\" merupakan inti frasa \"New Year's morning\".",
    "p": "waktu lampau selesai + kata kerja bentuk lampau",
    "t": "Tandai \"In 1890\" sebagai waktu yang sudah berakhir. Pilih bentuk lampau sederhana untuk peristiwa yang terjadi pada tahun tersebut.",
    "ex": [
      "In 1998, the archive has opened its doors to visitors. | 1998 | has opened | doors | visitors | B | has opened → opened",
      "The team has won its first title in 1987. | team | has won | title | 1987 | B | has won → won",
      "The bridge finally has reopened last Tuesday. | bridge | finally | has reopened | last Tuesday | C | has reopened → reopened",
      "Two hours after the storm, the crew has returned. | hours | storm | crew | has returned | D | has returned → returned",
      "In April 1923, the board has approved the project after a short debate. | has approved | project | after | short | A | has approved → approved"
    ]
  },
  30: {
    "s": "The Louisiana state legal system is based [[on|preposisi pelengkap based]] the legal system established.",
    "x": "\"With\" harus menjadi \"on\" karena sistem hukum itu didasarkan pada suatu sistem lain. Kedua kemunculan \"legal\" menerangkan \"system\". \"Established\" dapat berfungsi sebagai partisipel lampau yang menerangkan sistem kedua. Redaksi sumber berakhir pada \"established\" dan tidak menyebut di mana atau kapan sistem kedua dibentuk.",
    "p": "be based on + dasar atau sumber",
    "t": "Hafalkan \"based on\" sebagai satuan. Kata setelah \"on\" menyebut sumber atau dasar dari sistem yang dibahas.",
    "ex": [
      "The film is based with a short novel. | film | with | short | novel | B | with → on",
      "The estimate was largely based from surveys. | estimate | largely | from | surveys | C | from → on",
      "With what evidence is the claim based? | With | evidence | claim | based | A | With → On",
      "Their ranking is not entirely based with cost. | ranking | not | entirely | with | D | with → on",
      "The report was based at records from the archive. | report | at | records | archive | B | at → on"
    ]
  },
  31: {
    "s": "The White House was designed by James Hoban, an Irishman [[whose proposal in the design competition won $500|klausa adjektiva posesif]].",
    "x": "Proposal tersebut milik orang yang disebut sebelumnya. \"Whose proposal\" menjadi subjek \"won\", sehingga \"whom the\" harus menjadi \"whose\". \"Designed\" tepat dalam bentuk pasif, dan \"an\" mendahului bunyi vokal pada \"Irishman\". Nama James Hoban dibetulkan dari salah ketik pada sumber.",
    "p": "orang + whose + nomina + kata kerja",
    "t": "Uji kepemilikan dengan membuat kalimat bebas: \"his proposal won\". Ganti \"his\" dengan \"whose\" ketika kalimat itu menjadi klausa relatif.",
    "ex": [
      "We met the engineer whom the design won the award. | met | whom the | won | award | B | whom the → whose",
      "The artist returned to the patron who the support proved essential. | artist | returned | who the | essential | C | who the → whose",
      "Who signature appears on the map remained unclear. | Who | appears | map | unclear | A | Who → Whose",
      "A researcher who joined the team, whom the thesis addressed erosion, led the survey. | researcher | joined | team | whom the | D | whom the → whose",
      "The publisher called the writer whom the book had sold out. | publisher | called | whom the | sold | C | whom the → whose"
    ]
  },
  32: {
    "s": "Fuel cells, [[like|preposisi pembanding]] batteries, generate electricity by chemical reaction.",
    "x": "Frasa sisipan membandingkan sel bahan bakar dengan baterai. \"Like\" dapat diikuti objek \"batteries\", sedangkan \"alike\" tidak berfungsi sebagai preposisi seperti itu. \"Generate\" sesuai dengan subjek jamak \"fuel cells\". \"Electricity\" merupakan objek dan \"chemical reaction\" menjelaskan cara kerja.",
    "p": "like + nomina pembanding",
    "t": "Periksa apakah ada objek tepat setelah kata pembanding. Jika ada, pakai \"like\"; gunakan \"alike\" tanpa memaksanya mengambil objek.",
    "ex": [
      "Alike other insects, bees have six legs. | Alike | other | have | legs | A | Alike → Like",
      "These pumps, alike the older models, require oil. | pumps | alike | models | oil | B | alike → like",
      "The pattern, when observed from above, looks alike a spiral. | pattern | when | alike | spiral | C | alike → like",
      "Our method uses simple tools, much alike yours. | method | uses | tools | alike | D | alike → like",
      "Alike its neighbor, the village relies on fishing. | Alike | neighbor | village | fishing | A | Alike → Like"
    ]
  },
  33: {
    "s": "The Virginia Company, which founded [[the colony|artikel pada nomina terhitung tunggal]] at Jamestown, sent over glassmakers from Poland with the intention of developing the glass-making industry in the New World.",
    "x": "\"Colony\" adalah nomina terhitung tunggal yang perlu diberi penentu. Kunci menggunakan \"the colony\" untuk merujuk pada koloni yang dikenal di Jamestown. \"Which\" merujuk pada perusahaan. \"Of developing\" melengkapi \"intention\", dan \"industry\" dapat dipakai setelah \"the\".",
    "p": "artikel + nomina terhitung tunggal",
    "t": "Cari inti objek setelah \"founded\". Jika inti tunggal dapat dihitung, periksa penentunya; \"a colony\" juga gramatikal jika koloni baru diperkenalkan.",
    "ex": [
      "She found notebook under the desk. | found | notebook | under | desk | B | notebook → a notebook",
      "Orchard once stood between the mill and river. | Orchard | stood | mill | river | A | Orchard → An orchard",
      "The committee released report about traffic. | committee | released | report | traffic | C | report → a report",
      "We noticed fresh tracks beside fence. | noticed | fresh | beside | fence | D | fence → a fence",
      "The builders installed window above the stairs. | builders | window | above | stairs | B | window → a window"
    ]
  },
  34: {
    "s": "Of the more than 1,300 volcanoes in the world, only about 600 can [[be classified|pasif sesudah modal]] as active.",
    "x": "Gunung api menerima tindakan klasifikasi, sehingga \"can classify\" harus menjadi \"can be classified\". \"Volcanoes\" tepat dalam bentuk jamak setelah bilangan. \"Only\" membatasi jumlah sekitar 600. \"Active\" menyatakan kategori yang diberikan melalui \"as\". ",
    "p": "modal + be + past participle",
    "t": "Tanyakan siapa yang melakukan klasifikasi. Jika subjeknya adalah objek penelitian, gunakan \"can be\" dan bentuk ketiga kata kerja.",
    "ex": [
      "These files can encrypt before being sent. | files | encrypt | being | sent | B | encrypt → be encrypted",
      "The parcel must deliver by noon tomorrow. | parcel | deliver | noon | tomorrow | B | deliver → be delivered",
      "The survey shows that the bridge must replace. | survey | shows | bridge | replace | D | replace → be replaced",
      "Some rare specimens should preserve indefinitely. | Some | rare | preserve | indefinitely | C | preserve → be preserved",
      "Old batteries should recycle at a collection center. | batteries | should | recycle | collection | C | recycle → be recycled"
    ]
  },
  35: {
    "s": "Ben Franklin, needing one set of lenses for distant vision and [[another|pronomina another]] for near vision, devised bifocals in 1784.",
    "x": "\"Another\" menggantikan \"another set of lenses\". \"Other\" tanpa penentu tidak dapat menggantikan satu set dalam konteks ini. \"Needing\" memperkenalkan frasa partisipel dan \"distant vision\" menjelaskan fungsi set pertama. \"Devised\" merupakan predikat utama.",
    "p": "one + nomina, and another + keterangan",
    "t": "Setelah \"one set\", cari bentuk yang berarti satu set tambahan. \"Another\" dapat berdiri sendiri; jika kedua pilihan dianggap sebagai pasangan yang sudah ditetapkan, \"the other\" juga mungkin.",
    "ex": [
      "She kept one key and gave other to her neighbor. | kept | key | other | neighbor | C | other → another",
      "One team stayed, and other left for the ridge. | team | stayed | other | ridge | C | other → another",
      "Other joined the queue after one visitor had left. | Other | queue | visitor | left | A | Other → Another",
      "The draft mentions one cause clearly and discusses other in a footnote. | draft | cause | discusses | other | D | other → another",
      "We recorded one call in June and other in July. | recorded | call | June | other | D | other → another"
    ]
  },
  36: {
    "s": "Key West traces its modern settlement to an American [[businessman|nomina yang merujuk pada manusia]] who purchased the island in 1882.",
    "x": "\"Who purchased the island\" menerangkan seorang pembeli. \"Business\" biasanya merujuk pada usaha, sedangkan \"businessman\" menamai orang yang dimaksud. \"Its\" merujuk pada Key West dan \"settlement\" merupakan objek \"traces\". \"Purchased\" merupakan kata kerja lampau dalam klausa relatif.",
    "p": "nomina orang + who + kata kerja",
    "t": "Uji kata sebelum \"who\" dengan menanyakan siapa yang melakukan tindakan. Dalam konteks pembelian oleh seseorang, pilih nomina yang menamai orang.",
    "ex": [
      "The article names the invention who filed the patent. | article | invention | filed | patent | B | invention → inventor",
      "The museum honors the exploration who mapped the coast. | honors | exploration | mapped | coast | B | exploration → explorer",
      "Translation who lives nearby checked the letter. | Translation | lives | checked | letter | A | Translation → A translator",
      "We spoke with the local volunteer coordinator and an inspect who knew the site. | spoke | local | volunteer coordinator | inspect | D | inspect → inspector",
      "Our guide introduced the paint who restored the mural. | guide | introduced | paint | restored | C | paint → painter"
    ]
  },
  37: {
    "s": "The Indianapolis 500 race is run each Memorial Day weekend on the two-and-a-half-[[mile|satuan tunggal dalam pewatas majemuk]] Motor Speedway track outside of Indianapolis.",
    "x": "\"Two-and-a-half-mile\" menerangkan \"track\", sehingga satuannya berbentuk tunggal. \"Run\" merupakan bentuk ketiga yang benar setelah \"is\". \"Each\" tepat sebelum frasa tunggal \"Memorial Day weekend\". \"Outside\" menyatakan posisi lintasan.",
    "p": "angka + satuan tunggal + nomina",
    "t": "Lihat apakah ukuran berada sebelum nomina yang diukur. Bandingkan \"a mile-long road\" dengan \"the road is two miles long\".",
    "ex": [
      "The trip began with a three-hours drive north. | trip | hours | drive | north | B | hours → hour",
      "A five-minutes break followed the final lecture. | minutes | break | final | lecture | A | minutes → minute",
      "The crew built a wooden ten-feet fence. | crew | wooden | feet | fence | C | feet → foot",
      "We measured the slope near a new six-meters wall. | measured | slope | new | meters | D | meters → meter",
      "A two-days visit was arranged for June. | days | visit | arranged | June | A | days → day"
    ]
  },
  38: {
    "s": "The streets of Salt Lake City were laid out wide enough for an ox cart to [[make a turn|kolokasi]] without brushing the curb.",
    "x": "Bahasa Inggris memakai kolokasi \"make a turn\". \"Laid\" merupakan bentuk ketiga dalam \"were laid out\". \"Wide enough\" memakai urutan adjektiva lalu \"enough\", dan \"without brushing\" tepat karena \"without\" diikuti gerund. Salah ketik \"ex cart\" dibetulkan menjadi \"ox cart\".",
    "p": "make + a turn",
    "t": "Untuk tindakan berbelok, baca kata kerja dan objeknya sebagai satu ungkapan: \"make a turn\". Periksa bentuk kata kerja setelah \"to\".",
    "ex": [
      "The driver had to do a sharp turn at the junction. | driver | do | turn | junction | B | do → make",
      "We reached the sign and did a U-turn there. | reached | sign | did | there | C | did → made",
      "Do a left turn just beyond the stone bridge. | Do | just | stone | bridge | A | Do → Make",
      "The instructor asked them to do a wide turn. | instructor | asked | to | do | D | do → make",
      "Before parking, the rider did a full turn around the marker. | parking | did | turn | marker | B | did → made"
    ]
  },
  39: {
    "s": "Most of the vertebrae have two flanges, or wings, one on each side, [[called|klausa relatif pasif tereduksi]] transverse processes.",
    "x": "Sayap tersebut diberi nama \"transverse processes\", sehingga bentuk ringkasnya \"called transverse processes\". \"Calling\" akan membuat sayap seolah-olah bertindak memberi nama. \"Most\" mengacu pada sebagian besar vertebra, dan \"have\" sesuai dengan jumlah jamak. \"Side\" berbentuk tunggal setelah \"each\".",
    "p": "nomina + past participle",
    "t": "Kembangkan bentuk ringkas menjadi \"wings that are called ...\". Hapus \"that are\" untuk memperoleh bentuk yang sesuai.",
    "ex": [
      "The bird has a crest calling a crown by keepers. | bird | crest | calling | keepers | C | calling → called",
      "We examined the specimens collecting during the expedition. | examined | collecting | during | expedition | B | collecting → collected",
      "The letter was inside a box sealing with wax. | letter | inside | box | sealing | D | sealing → sealed",
      "Writing in pencil, the notes remained easy to read. | Writing | notes | easy | read | A | Writing → Written",
      "The crew recovered a device designing for deep water. | crew | device | designing | water | C | designing → designed"
    ]
  },
  40: {
    "s": "Overlooking the Hudson River in New York, the Cloisters included [[parts of|of penghubung bagian dengan keseluruhan]] several medieval monasteries and chapels brought from Europe.",
    "x": "\"Several medieval monasteries and chapels\" menunjukkan bangunan asal bagian-bagian itu, sehingga diperlukan \"parts of\". \"Overlooking\" menerangkan posisi The Cloisters. \"Included\" adalah predikat utama. \"Brought from Europe\" menerangkan bagian-bagian yang dibawa dari Eropa.",
    "p": "parts + of + keseluruhan",
    "t": "Jika setelah \"parts\" disebut benda asalnya, sisipkan \"of\". Uji dengan contoh \"parts of a machine\".",
    "ex": [
      "The truck carried parts several engines to the repair shop. | truck | several | repair | shop | B | several → of several",
      "Parts the old wall were reused for a gate. | Parts | wall | reused | gate | A | Parts → Parts of",
      "The museum displayed parts a damaged clock. | museum | displayed | a | clock | C | a → of a",
      "We examined three surviving wooden parts the boat. | examined | three | wooden | parts | D | parts → parts of",
      "The letter describes parts the original plan. | letter | the | original | plan | B | the → of the"
    ]
  },
};
