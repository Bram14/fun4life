import React, { useState } from "react";
import Icon from "./Icon";

export const GameMagnitude = ({ navigate, lang = "id" }) => {
  const [selectedTokoh, setSelectedTokoh] = useState(null);

  const t = {
    id: {
      title: "Tokoh Inspiratif Indonesia",
      subtitle: "Mari belajar dari keberanian (Magnitude) para tokoh hebat bangsa ini. Klik setiap kartu untuk melihat figur mereka!",
      viewDetail: "Lihat Detail",
      detailTitle: "Tokoh Inspirasi Magnitude",
      storyHeader: "Kisah Inspiratif & Efikasi Diri",
      readWiki: "Baca di Wikipedia",
      close: "Tutup"
    },
    en: {
      title: "Inspirational Indonesian Figures",
      subtitle: "Let's learn from the courage (Magnitude) of these great figures of the nation. Click on each card to view their profiles!",
      viewDetail: "View Details",
      detailTitle: "Magnitude Inspirational Figure",
      storyHeader: "Inspirational Story & Self-Efficacy",
      readWiki: "Read on Wikipedia",
      close: "Close"
    }
  }[lang];

  const tokohData = [
    {
      name: "Prabowo Subianto",
      role: lang === "id" ? "Presiden RI" : "President of Indonesia",
      desc: lang === "id" 
        ? "Menunjukkan kegigihan luar biasa dalam karir militer dan politik hingga terpilih sebagai Presiden Republik Indonesia."
        : "Showed extraordinary persistence in his military and political career until being elected as the President of Indonesia.",
      story: lang === "id"
        ? "Prabowo Subianto Djojohadikusumo lahir di Jakarta pada 17 Oktober 1951. Beliau adalah Presiden Republik Indonesia ke-8. Sebelum terjun ke dunia politik, Prabowo meniti karir militer yang cemerlang di TNI Angkatan Darat selama 28 tahun dan menjabat sebagai Danjen Kopassus hingga Panglima Kostrad.\n\nPerjalanan karir politik Prabowo dipenuhi kegigihan luar biasa. Meskipun menghadapi beberapa kegagalan dalam pemilu presiden sebelumnya, beliau tidak pernah menyerah. Sikap optimis dan daya juang yang konsisten membawanya memenangkan Pemilu 2024 dan resmi dilantik menjadi Presiden Republik Indonesia. Kisah hidupnya mengajarkan pentingnya resiliensi dan keyakinan diri (self-efficacy) dalam mengejar impian pengabdian kepada bangsa."
        : "Prabowo Subianto Djojohadikusumo was born in Jakarta on October 17, 1951. He is the 8th President of the Republic of Indonesia. Before entering politics, Prabowo pursued a brilliant military career in the Indonesian Army for 28 years.\n\nHis political career path was filled with incredible persistence. Despite facing several failures in previous presidential elections, he never gave up. His optimistic attitude and consistent fighting spirit led him to win the 2024 Election and be officially inaugurated as President. His life story teaches the importance of resilience and self-belief (self-efficacy) in pursuing dreams of service to the nation.",
      avatar: "PS",
      bg: "bg-emerald-50",
      border: "border-emerald-200 hover:border-emerald-400",
      badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
      btnColor: "bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white border-emerald-100",
      avatarBg: "dcfce7",
      avatarColor: "166534",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Prabowo_Subianto_2024_official_portrait.jpg/500px-Prabowo_Subianto_2024_official_portrait.jpg"
    },
    {
      name: "Anies Baswedan",
      role: lang === "id" ? "Teknokrat & Pemimpin" : "Technocrat & Leader",
      desc: lang === "id"
        ? "Menggagas program Indonesia Mengajar dan menjabat sebagai Gubernur DKI Jakarta."
        : "Initiated the Indonesia Mengajar program and served as the Governor of Jakarta.",
      story: lang === "id"
        ? "H. Anies Rasyid Baswedan, S.E., M.P.P., Ph.D. lahir di Kuningan pada 7 Mei 1969. Beliau adalah seorang akademisi, aktivis sosial, dan politisi terkemuka Indonesia. Beliau pernah menjabat sebagai Rektor Universitas Paramadina, Menteri Pendidikan dan Kebudayaan RI, serta Gubernur DKI Jakarta periode 2017–2022.\n\nSalah satu kontribusi sosialnya yang paling terkenal adalah mendirikan 'Indonesia Mengajar', gerakan yang mengirimkan sarjana-sarjana terbaik ke pelosok negeri untuk mengajar anak-anak. Perjalanan karirnya menunjukkan dedikasi tinggi pada dunia pendidikan dan kepemimpinan publik. Kisahnya menginspirasi pentingnya keyakinan diri (self-efficacy) dan keberanian mengambil inisiatif (Magnitude) untuk membawa perubahan positif bagi masyarakat luas."
        : "H. Anies Rasyid Baswedan, Ph.D. was born in Kuningan on May 7, 1969. He is a prominent Indonesian academic, social activist, and politician. He served as the Rector of Paramadina University, Minister of Education and Culture, and Governor of Jakarta (2017–2022).\n\nOne of his most famous social contributions is founding 'Indonesia Mengajar' (Indonesia Teaches), a movement that sends top university graduates to remote areas of the country to teach. His career path shows a high dedication to education and public leadership. His story inspires the importance of self-efficacy and the courage to take initiatives (Magnitude) to bring positive changes to society.",
      avatar: "AB",
      bg: "bg-teal-50",
      border: "border-teal-200 hover:border-teal-400",
      badgeColor: "bg-teal-100 text-teal-700 border-teal-200",
      btnColor: "bg-teal-50 text-teal-600 hover:bg-teal-500 hover:text-white border-teal-100",
      avatarBg: "ccfbf1",
      avatarColor: "0f766e",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Anies_Baswedan%2C_Candidate_for_Indonesia%27s_President_in_2024.jpg/500px-Anies_Baswedan%2C_Candidate_for_Indonesia%27s_President_in_2024.jpg"
    },
    {
      name: "B.J. Habibie",
      role: lang === "id" ? "Teknokrat Dunia" : "World Technocrat",
      desc: lang === "id"
        ? "Memimpin pembuatan pesawat terbang nasional pertama, N-250 Gatotkaca."
        : "Led the creation of the first national aircraft, N-250 Gatotkaca.",
      story: lang === "id"
        ? "Prof. Dr. Ing. H. Bacharuddin Jusuf Habibie lahir di Parepare pada 25 Juni 1936. Beliau dikenal sebagai ilmuwan dirgantara kelas dunia, penemu 'Faktor Habibie' (rumus menghitung keretakan sayap pesawat), dan Presiden Republik Indonesia ke-3.\n\nHabibie mendedikasikan hidupnya untuk membuktikan bahwa putra-putri Indonesia mampu menguasai teknologi tinggi. Di bawah kepemimpinannya, Indonesia berhasil merancang dan menerbangkan pesawat buatan dalam negeri pertama, N-250 Gatotkaca, pada tahun 1995. Kepandaian, keuletan, dan kecintaannya pada tanah air menginspirasi jutaan anak muda Indonesia untuk berani bermimpi setinggi langit di bidang sains dan teknologi."
        : "Prof. Dr. Ing. H. Bacharuddin Jusuf Habibie was born in Parepare on June 25, 1936. He is known as a world-class aerospace scientist, the discoverer of the 'Habibie Factor' (a formula to calculate aircraft wing cracks), and the 3rd President of Indonesia.\n\nHabibie dedicated his life to proving that Indonesian youth are capable of mastering high technology. Under his leadership, Indonesia successfully designed and flew its first domestic aircraft, N-250 Gatotkaca, in 1995. His intelligence, tenacity, and love for the homeland inspire millions of young Indonesians to dare to dream high in science and technology.",
      avatar: "BH",
      bg: "bg-blue-50",
      border: "border-blue-200 hover:border-blue-400",
      badgeColor: "bg-blue-100 text-blue-700 border-blue-200",
      btnColor: "bg-blue-50 text-blue-600 hover:bg-blue-500 hover:text-white border-blue-100",
      avatarBg: "dbeafe",
      avatarColor: "1e40af",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/B._J._Habibie%2C_President_of_Indonesia_portrait.jpg/500px-B._J._Habibie%2C_President_of_Indonesia_portrait.jpg"
    },
    {
      name: "Susi Pudjiastuti",
      role: lang === "id" ? "Wirausahawan & Menteri" : "Entrepreneur & Minister",
      desc: lang === "id"
        ? "Merintis maskapai penerbangan dan berani menjaga kedaulatan laut kita."
        : "Pioneered a charter airline and courageously guarded our maritime sovereignty.",
      story: lang === "id"
        ? "Susi Pudjiastuti lahir di Pangandaran pada 15 Januari 1965. Beliau adalah seorang pengusaha sukses yang memulai usahanya dari pengepul ikan hingga memiliki maskapai penerbangan perintis Susi Air. Beliau juga pernah menjabat sebagai Menteri Kelautan dan Perikanan Republik Indonesia periode 2014-2019.\n\nSebagai menteri, Susi dikenal dengan gaya kepemimpinannya yang eksentrik, berani, dan tanpa kompromi dalam menjaga kedaulatan laut Indonesia. Kebijakan penenggelaman kapal asing pencuri ikan yang terkenal dengan jargon 'Tenggelamkan!' membuktikan keberaniannya yang luar biasa. Perjalanan hidupnya dari putus sekolah hingga sukses menunjukkan bahwa kerja keras, integritas, dan keyakinan pada potensi diri sendiri adalah kunci kesuksesan sejati."
        : "Susi Pudjiastuti was born in Pangandaran on January 15, 1965. She is a successful entrepreneur who started her business as a fish collector and grew it into the pioneer airline Susi Air. She also served as the Minister of Maritime Affairs and Fisheries of the Republic of Indonesia (2014-2019).\n\nAs minister, Susi was known for her eccentric, brave, and uncompromising leadership style in safeguarding Indonesian waters. Her policy of sinking foreign fish-poaching boats, famous for the slogan 'Tenggelamkan!' (Sink it!), proved her extraordinary bravery. Her life journey from dropping out of school to achieving success shows that hard work, integrity, and self-belief are keys to true success.",
      avatar: "SP",
      bg: "bg-cyan-50",
      border: "border-cyan-200 hover:border-cyan-400",
      badgeColor: "bg-cyan-100 text-cyan-700 border-cyan-200",
      btnColor: "bg-cyan-50 text-cyan-600 hover:bg-cyan-500 hover:text-white border-cyan-100",
      avatarBg: "ecfeff",
      avatarColor: "0e7490",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Susi_Pudjiastuti.jpg/500px-Susi_Pudjiastuti.jpg"
    },
    {
      name: "Jenderal Sudirman",
      role: lang === "id" ? "Panglima Gerilya" : "Guerrilla Commander",
      desc: lang === "id"
        ? "Memimpin taktik perang gerilya dalam kondisi paru-paru sakit parah."
        : "Led guerrilla war tactics while suffering from severe lung illness.",
      story: lang === "id"
        ? "Jenderal Besar TNI (Anumerta) Raden Soedirman lahir di Purbalingga pada 24 Januari 1916. Beliau adalah Panglima Besar Tentara Nasional Indonesia pertama yang sangat dihormati. Dalam sejarah perjuangan kemerdekaan, beliau memimpin perang gerilya melawan pasukan Belanda yang ingin menjajah kembali Indonesia.\n\nMeskipun sedang menderita penyakit paru-paru parah yang mengharuskannya ditandu, Jenderal Sudirman menolak untuk beristirahat dan tetap memimpin pasukannya keluar-masuk hutan selama berbulan-bulan. Keteguhan prinsip, dedikasi, dan keberanian fisik serta mentalnya di medan perang menjadikannya panutan abadi patriotisme dan ketahanan diri yang luar biasa."
        : "General Sudirman was born in Purbalingga on January 24, 1916. He was the highly respected first Commander-in-Chief of the Indonesian National Armed Forces. During the independence struggle, he led guerrilla warfare against Dutch forces wishing to colonize Indonesia again.\n\nEven though he suffered from a severe lung disease that required him to be carried on a litter, General Sudirman refused to rest and continued to lead his troops in and out of the jungle for months. His steadfast principles, dedication, and physical and mental courage on the battlefield make him an eternal role model of patriotism and incredible resilience.",
      avatar: "JS",
      bg: "bg-amber-50",
      border: "border-amber-200 hover:border-amber-400",
      badgeColor: "bg-amber-100 text-amber-700 border-amber-200",
      btnColor: "bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white border-amber-100",
      avatarBg: "fef3c7",
      avatarColor: "92400e",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Sudirman.jpg/500px-Sudirman.jpg"
    },
    {
      name: "Sri Mulyani Indrawati",
      role: lang === "id" ? "Ekonom Global" : "Global Economist",
      desc: lang === "id"
        ? "Menteri Keuangan berprestasi tinggi yang diakui secara internasional."
        : "High-achieving Minister of Finance recognized internationally.",
      story: lang === "id"
        ? "Sri Mulyani Indrawati, S.E., M.Sc., Ph.D. lahir di Bandar Lampung pada 26 Agustus 1962. Beliau adalah ekonom terkemuka Indonesia yang menjabat sebagai Menteri Keuangan di bawah beberapa kepemimpinan presiden berbeda. Beliau juga pernah menjabat sebagai Direktur Pelaksana Bank Dunia (World Bank) pada tahun 2010-2016.\n\nSri Mulyani dikenal secara internasional karena reputasinya dalam reformasi birokrasi, penegakan integritas keuangan, dan kemampuannya menjaga stabilitas ekonomi Indonesia di tengah krisis global. Prestasinya diakui lewat berbagai penghargaan sebagai Menteri Keuangan Terbaik di Asia. Kisahnya mengajarkan pentingnya profesionalisme, integritas tinggi, dan dedikasi kepada kemakmuran negara."
        : "Sri Mulyani Indrawati, Ph.D. was born in Bandar Lampung on August 26, 1962. She is a leading Indonesian economist who served as Minister of Finance under several different presidential administrations. She also served as the Managing Director of the World Bank from 2010 to 2016.\n\nSri Mulyani is recognized internationally for her reputation in bureaucratic reform, enforcement of financial integrity, and her ability to maintain Indonesia's economic stability amidst global crises. Her achievements were recognized through various awards as the Best Minister of Finance in Asia. Her story teaches the importance of professionalism, high integrity, and dedication to the country's prosperity.",
      avatar: "SM",
      bg: "bg-violet-50",
      border: "border-violet-200 hover:border-violet-400",
      badgeColor: "bg-violet-100 text-violet-700 border-violet-200",
      btnColor: "bg-violet-50 text-violet-600 hover:bg-violet-500 hover:text-white border-violet-100",
      avatarBg: "f5f3ff",
      avatarColor: "5b21b6",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Sri_Mulyani%2C_Menteri_Keuangan_%282021%29.jpg/500px-Sri_Mulyani%2C_Menteri_Keuangan_%282021%29.jpg"
    },
    {
      name: "Joko Widodo",
      role: lang === "id" ? "Presiden RI ke-7" : "7th President of Indonesia",
      desc: lang === "id"
        ? "Mulai dari pengusaha mebel hingga menjadi Presiden Indonesia dua periode dengan gaya kepemimpinan blusukan."
        : "Rose from a furniture businessman to a two-term Indonesian President with a signature 'blusukan' leadership style.",
      story: lang === "id"
        ? "Ir. H. Joko Widodo lahir di Surakarta pada 21 Juni 1961. Beliau adalah Presiden ke-7 Republik Indonesia. Sebelum menjadi politisi, Jokowi memulai karirnya dari bawah sebagai pengusaha mebel sederhana di Solo, menghadapi berbagai pasang surut dunia bisnis.\n\nKepemimpinan Jokowi dicirikan oleh gaya 'blusukan'—turun langsung ke masyarakat untuk mendengar keluhan dan mencari solusi. Beliau meniti karir politik dari Walikota Surakarta, Gubernur DKI Jakarta, hingga terpilih sebagai Presiden RI selama dua periode. Perjalanan hidupnya membuktikan bahwa latar belakang sederhana bukan penghalang untuk mencapai posisi kepemimpinan tertinggi melalui ketulusan kerja dan kerja keras nyata."
        : "Ir. H. Joko Widodo was born in Surakarta on June 21, 1961. He is the 7th President of the Republic of Indonesia. Before becoming a politician, Jokowi started his career from the bottom as a simple furniture businessman in Solo, facing various ups and downs of the business world.\n\nJokowi's leadership is characterized by his 'blusukan' style—going directly to the community to listen to complaints and find solutions. He climbed the political ladder from Mayor of Surakarta, Governor of Jakarta, to being elected President for two terms. His life journey proves that a humble background is not a barrier to achieving the highest leadership position through sincere work and real hard work.",
      avatar: "JW",
      bg: "bg-orange-50",
      border: "border-orange-200 hover:border-orange-400",
      badgeColor: "bg-orange-100 text-orange-700 border-orange-200",
      btnColor: "bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white border-orange-100",
      avatarBg: "fff7ed",
      avatarColor: "c2410c",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Joko_Widodo_2019_official_portrait.jpg/500px-Joko_Widodo_2019_official_portrait.jpg"
    },
    {
      name: "Bahlil Lahadalia",
      role: lang === "id" ? "Menteri ESDM" : "Minister of Energy & Mineral Resources",
      desc: lang === "id"
        ? "Memulai karir dari sopir angkot dan pengusaha daerah hingga sukses menjadi menteri di kabinet pemerintahan."
        : "Started his career as a public transport driver and regional businessman before succeeding as a cabinet minister.",
      story: lang === "id"
        ? "Bahlil Lahadalia, S.E., M.Si. lahir di Banda, Maluku Tengah pada 7 Agustus 1976. Saat ini menjabat sebagai Menteri Energi dan Sumber Daya Mineral (ESDM). Sebelum menjadi pejabat publik, Bahlil memiliki latar belakang masa kecil yang sangat menantang dan serba kekurangan.\n\nDemi membiayai sekolah, Bahlil pernah bekerja sebagai penjual kue, kondektur, hingga sopir angkot. Melalui kerja keras, tekad baja, dan kemampuan berjejaring, ia berhasil mendirikan berbagai usaha hingga menjadi Ketua Umum HIPMI. Karirnya yang melesat dari daerah hingga menjadi menteri membuktikan bahwa tekad pantang menyerah dan mental wirausaha dapat mengubah nasib seseorang secara drastis."
        : "Bahlil Lahadalia, M.Si. was born in Banda, Central Maluku on August 7, 1976. He currently serves as the Minister of Energy and Mineral Resources (ESDM). Before becoming a public official, Bahlil had a highly challenging and impoverished childhood background.\n\nTo finance his education, Bahlil worked as a cake seller, public transport conductor, and driver. Through hard work, steel determination, and networking skills, he successfully established various businesses until becoming the General Chairman of HIPMI. His soaring career from the regions to becoming a minister proves that unyielding determination and an entrepreneurial mindset can drastically change one's destiny.",
      avatar: "BL",
      bg: "bg-lime-50",
      border: "border-lime-200 hover:border-lime-400",
      badgeColor: "bg-lime-100 text-lime-700 border-lime-200",
      btnColor: "bg-lime-50 text-lime-600 hover:bg-lime-500 hover:text-white border-lime-100",
      avatarBg: "f7fee7",
      avatarColor: "4d7c0f",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Bahlil_Lahadalia_Official_Portrait.png/500px-Bahlil_Lahadalia_Official_Portrait.png"
    },
    {
      name: "Nadiem Makarim",
      role: lang === "id" ? "Inovator Teknologi" : "Tech Innovator",
      desc: lang === "id"
        ? "Merevolusi sistem transportasi Indonesia lewat pendirian Gojek."
        : "Revolutionized the Indonesian transportation system by founding Gojek.",
      story: lang === "id"
        ? "Nadiem Anwar Makarim, B.A., M.B.A. lahir di Singapura pada 4 Juli 1984. Beliau adalah pendiri Gojek, startup decacorn pertama di Indonesia yang merevolusi transportasi dan ekonomi digital tanah air. Beliau juga menjabat sebagai Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi RI.\n\nNadiem menunjukkan inovasi luar biasa dengan memanfaatkan teknologi untuk memecahkan masalah sehari-hari tukang ojek dan masyarakat urban. Keberaniannya mengambil risiko untuk meninggalkan karir mapan dan merintis usaha baru menginspirasi lahirnya ekosistem startup digital di Indonesia. Kisahnya mengajarkan keberanian berinovasi dan pentingnya kreativitas pemecahan masalah."
        : "Nadiem Anwar Makarim, M.B.A. was born in Singapore on July 4, 1984. He is the founder of Gojek, Indonesia's first decacorn startup that revolutionized transportation and the digital economy. He also served as the Minister of Education, Culture, Research, and Technology.\n\nNadiem showed incredible innovation by using technology to solve daily problems of motorcycle taxi drivers and urban communities. His courage to take risks, leave an established career, and pioneer a new business inspired the birth of the digital startup ecosystem in Indonesia. His story teaches the courage to innovate and the importance of creative problem-solving.",
      avatar: "NM",
      bg: "bg-indigo-50",
      border: "border-indigo-200 hover:border-indigo-400",
      badgeColor: "bg-indigo-100 text-indigo-700 border-indigo-200",
      btnColor: "bg-indigo-50 text-indigo-600 hover:bg-indigo-500 hover:text-white border-indigo-100",
      avatarBg: "e0e7ff",
      avatarColor: "3730a3",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Nadiem_Minister.jpg/500px-Nadiem_Minister.jpg"
    },
    {
      name: "Gibran Rakabuming",
      role: lang === "id" ? "Wakil Presiden RI & Pengusaha" : "Vice President & Entrepreneur",
      desc: lang === "id"
        ? "Mengawali karir sebagai pengusaha kuliner sukses, menjadi Walikota Surakarta, hingga terpilih sebagai Wakil Presiden RI termuda."
        : "Started as a culinary entrepreneur, served as Mayor of Surakarta, and became the youngest Vice President of RI.",
      story: lang === "id"
        ? "Gibran Rakabuming Raka lahir di Surakarta pada 1 Oktober 1987. Beliau adalah Wakil Presiden Republik Indonesia ke-14 yang dilantik pada 20 Oktober 2024. Gibran meniti karir awalnya dari bawah sebagai wirausahawan mandiri yang sukses mendirikan bisnis katering dan martabak (Markobar) tanpa bergantung pada nama besar ayahnya, Joko Widodo.\n\nMemasuki dunia pelayanan publik, Gibran terpilih menjadi Walikota Surakarta pada tahun 2021, di mana ia membawa inovasi digitalisasi daerah dan pertumbuhan ekonomi kota yang pesat. Sikapnya yang tenang dan tekadnya yang kuat membawanya mencetak sejarah sebagai Wakil Presiden termuda dalam sejarah Indonesia. Kisah perjuangannya mengajarkan pentingnya kemandirian, efikasi diri, dan kesiapan mental menghadapi tanggung jawab besar di usia muda."
        : "Gibran Rakabuming Raka was born in Surakarta on October 1, 1987. He is the 14th Vice President of the Republic of Indonesia, inaugurated on October 20, 2024. Gibran built his early career from scratch as an independent entrepreneur, successfully founding catering and food businesses (Markobar) without relying on the name of his father, Joko Widodo.\n\nEntering public service, Gibran was elected as the Mayor of Surakarta in 2021, bringing digital innovation and rapid economic growth to the city. His calm demeanor and strong resolve led him to make history as the youngest Vice President in Indonesian history. His journey teaches the values of independence, self-efficacy, and mental readiness to take on major responsibilities at a young age.",
      avatar: "GR",
      bg: "bg-rose-50",
      border: "border-rose-200 hover:border-rose-400",
      badgeColor: "bg-rose-100 text-rose-700 border-rose-200",
      btnColor: "bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white border-rose-100",
      avatarBg: "ffe4e6",
      avatarColor: "9f1239",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Gibran_Rakabuming_2024_official_portrait.jpg/500px-Gibran_Rakabuming_2024_official_portrait.jpg"
    },
    {
      name: "Merry Riana",
      role: lang === "id" ? "Motivator & Penulis" : "Motivator & Author",
      desc: lang === "id"
        ? "Bertahan hidup dengan serba kekurangan hingga menjadi miliarder muda."
        : "Survived extreme hardships to become a young self-made millionaire.",
      story: lang === "id"
        ? "Merry Riana, B.Eng. lahir di Jakarta pada 29 Mei 1980. Beliau dikenal sebagai motivator perempuan nomor satu di Indonesia dan Asia, penulis buku terlaris, serta pengusaha sukses. Kisah perjuangannya meraih pendapatan sejuta dolar di Singapura diabadikan dalam film 'Mimpi Sejuta Dolar'.\n\nSaat terjadi krisis di Indonesia tahun 1998, Merry harus kuliah di Singapura dengan utang dan uang jajan sangat terbatas. Beliau bertahan hidup dengan makan mi instan dan membagikan brosur di jalanan. Melalui kerja keras luar biasa di bidang keuangan, ia berhasil mencapai kebebasan finansial di usia 26 tahun. Merry aktif memotivasi anak muda untuk selalu berani bermimpi dan bertindak nyata."
        : "Merry Riana, B.Eng. was born in Jakarta on May 29, 1980. She is known as the number one female motivator in Indonesia and Asia, a bestselling author, and a successful entrepreneur. The story of her struggle to achieve a million-dollar income in Singapore was immortalized in the movie 'Merry Riana: Mimpi Sejuta Dolar'.\n\nDuring the 1998 crisis in Indonesia, Merry had to study in Singapore with student loans and very limited pocket money. She survived by eating instant noodles and distributing flyers on the streets. Through extraordinary hard work in the financial sector, she achieved financial freedom at age 26. Merry actively motivates young people to always dare to dream and take action.",
      avatar: "MR",
      bg: "bg-red-50",
      border: "border-red-200 hover:border-red-400",
      badgeColor: "bg-red-100 text-red-700 border-red-200",
      btnColor: "bg-red-50 text-red-600 hover:bg-red-500 hover:text-white border-red-100",
      avatarBg: "fef2f2",
      avatarColor: "b91c1c",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Merry_Riana_in_2023.jpg/500px-Merry_Riana_in_2023.jpg"
    },
    {
      name: "Anggun C. Sasmi",
      role: lang === "id" ? "Diva Internasional" : "International Diva",
      desc: lang === "id"
        ? "Berani merantau ke Eropa demi menembus pasar musik internasional."
        : "Courageously migrated to Europe to break into the international music market.",
      story: lang === "id"
        ? "Anggun Cipta Sasmi lahir di Jakarta pada 29 April 1974. Beliau adalah diva internasional asal Indonesia yang berhasil menembus industri musik Eropa dan dunia. Album internasional pertamanya, 'Snow on the Sahara', dirilis di lebih dari 33 negara dan sukses besar.\n\nDi puncak popularitasnya di Indonesia pada usia 20 tahun, Anggun mengambil keputusan berani untuk menjual perusahaannya dan merantau ke Eropa demi mengejar mimpi go international. Menghadapi penolakan berkali-kali di London dan Paris tidak menyurutkan tekadnya hingga akhirnya ia dikontrak oleh label internasional. Keberanian keluar dari zona nyaman adalah pelajaran berharga dari sosok Anggun."
        : "Anggun Cipta Sasmi was born in Jakarta on April 29, 1974. She is an international diva from Indonesia who successfully broke into the European and world music industries. Her first international album, 'Snow on the Sahara', was released in over 33 countries and became a huge success.\n\nAt the peak of her popularity in Indonesia at age 20, Anggun made the bold decision to sell her production company and migrate to Europe to pursue her dream of going international. Facing repeated rejections in London and Paris did not dampen her resolve until she was finally signed by an international label. Her courage to step out of her comfort zone is a valuable lesson.",
      avatar: "AS",
      bg: "bg-purple-50",
      border: "border-purple-200 hover:border-purple-400",
      badgeColor: "bg-purple-100 text-purple-700 border-purple-200",
      btnColor: "bg-purple-50 text-purple-600 hover:bg-purple-500 hover:text-white border-purple-100",
      avatarBg: "faf5ff",
      avatarColor: "6b21a8",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Anggun_at_Sundance_Film_Festival_2026-9_%28cropped%29.jpg/500px-Anggun_at_Sundance_Film_Festival_2026-9_%28cropped%29.jpg"
    },
    {
      name: "Tri Rismaharini",
      role: lang === "id" ? "Pemimpin Pemberani" : "Brave Leader",
      desc: lang === "id"
        ? "Walikota tegas yang berhasil mengubah citra kota Surabaya."
        : "Strict mayor who successfully transformed the city of Surabaya.",
      story: lang === "id"
        ? "Dr. (H.C.) Ir. Tri Rismaharini, M.T. lahir di Kediri pada 20 November 1961. Beliau menjabat sebagai Menteri Sosial RI dan sebelumnya menjabat sebagai Walikota Surabaya perempuan pertama selama dua periode.\n\nRisma dikenal dengan kepemimpinannya yang sangat disiplin, tegas, dan berpihak pada rakyat kecil. Di bawah kepemimpinannya, Kota Surabaya bertransformasi menjadi kota hijau yang tertata rapi dan meraih banyak penghargaan internasional. Beliau tidak ragu untuk turun langsung mengatur lalu lintas, membersihkan taman, hingga menutup lokalisasi legendaris Dolly demi kebaikan masyarakat. Ketegasan dan aksi nyatanya membuktikan keberanian pemimpin perempuan."
        : "Dr. (H.C.) Ir. Tri Rismaharini, M.T. was born in Kediri on November 20, 1961. She served as the Minister of Social Affairs and previously served as the first female Mayor of Surabaya for two terms.\n\nRisma is known for her highly disciplined, firm, and pro-people leadership style. Under her leadership, Surabaya transformed into a well-organized green city and won many international awards. She did not hesitate to directly direct traffic, clean parks, or close down the legendary red-light district Dolly for the public good. Her firmness and real action prove the courage of female leaders.",
      avatar: "TR",
      bg: "bg-teal-50",
      border: "border-teal-200 hover:border-teal-400",
      badgeColor: "bg-teal-100 text-teal-700 border-teal-200",
      btnColor: "bg-teal-50 text-teal-600 hover:bg-teal-500 hover:text-white border-teal-100",
      avatarBg: "f0fdfa",
      avatarColor: "0f766e",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Tri_Rismaharini%2C_Menteri_Sosial_RI_%282023%29.jpg/500px-Tri_Rismaharini%2C_Menteri_Sosial_RI_%282023%29.jpg"
    },
    {
      name: "Nicholas Saputra",
      role: lang === "id" ? "Aktivis Lingkungan" : "Environmental Activist",
      desc: lang === "id"
        ? "Menggunakan pengaruhnya untuk menyebarkan kepedulian alam."
        : "Uses his influence to spread awareness about nature.",
      story: lang === "id"
        ? "Nicholas Schubring Saputra lahir di Jakarta pada 24 Februari 1984. Beliau adalah aktor berbakat peraih Piala Citra yang dikenal luas lewat perannya sebagai Rangga dalam film legendaris 'Ada Apa dengan Cinta?'. Selain berakting, ia mendedikasikan hidupnya sebagai aktivis lingkungan dan duta UNICEF.\n\nNicholas menggunakan popularitasnya untuk menyuarakan perlindungan gajah Sumatra, konservasi hutan, serta pentingnya sanitasi air bersih bagi anak-anak Indonesia. Ia aktif mendokumentasikan keindahan alam dan isu-isu ekologis melalui media sosial pribadinya. Kiprahnya menunjukkan bagaimana pengaruh publik figur dapat digunakan untuk membawa perubahan positif bagi kelestarian bumi."
        : "Nicholas Schubring Saputra was born in Jakarta on February 24, 1984. He is a talented actor and Citra Award winner who is widely known for his role as Rangga in the legendary film 'Ada Apa dengan Cinta?'. Besides acting, he dedicates his life as an environmental activist and UNICEF ambassador.\n\nNicholas uses his popularity to voice the protection of Sumatran elephants, forest conservation, and the importance of clean water sanitation for Indonesian children. He actively documents natural beauty and ecological issues through his social media. His work shows how a public figure's influence can be used to bring positive change for the earth's conservation.",
      avatar: "NS",
      bg: "bg-sky-50",
      border: "border-sky-200 hover:border-sky-400",
      badgeColor: "bg-sky-100 text-sky-700 border-sky-200",
      btnColor: "bg-sky-50 text-sky-600 hover:bg-sky-500 hover:text-white border-sky-100",
      avatarBg: "f0f9ff",
      avatarColor: "0369a1",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Nicholas_Saputra%2C_Sorgemagz.com_-_1_Pertanyaan%2C_1_Orang%2C_Nicholas_Saputra.jpg/500px-Nicholas_Saputra%2C_Sorgemagz.com_-_1_Pertanyaan%2C_1_Orang%2C_Nicholas_Saputra.jpg"
    },
    {
      name: "Adi Utarini",
      role: lang === "id" ? "Peneliti Kesehatan" : "Health Researcher",
      desc: lang === "id"
        ? "Memimpin riset terobosan Wolbachia untuk menekan demam berdarah."
        : "Led the breakthrough Wolbachia research to suppress dengue fever.",
      story: lang === "id"
        ? "Prof. dr. Adi Utarini, M.Sc., MPH, Ph.D. lahir di Yogyakarta pada 4 Juni 1965. Beliau adalah peneliti kesehatan masyarakat dari Universitas Gadjah Mada (UGM) yang masuk dalam daftar 100 Orang Paling Berpengaruh di Dunia versi majalah TIME tahun 2021.\n\nAdi Utarini memimpin riset terobosan menanam bakteri Wolbachia pada nyamuk Aedes aegypti untuk menekan penularan demam berdarah dengue (DBD). Riset yang berlangsung bertahun-tahun di Yogyakarta ini terbukti sukses menurunkan kasus DBD hingga 77%. Ketekunannya dalam riset sains yang berdampak nyata bagi keselamatan jutaan jiwa membuktikan dedikasi keilmuan yang luar biasa."
        : "Prof. dr. Adi Utarini, Ph.D. was born in Yogyakarta on June 4, 1965. She is a public health researcher from Gadjah Mada University (UGM) who was included in TIME magazine's list of the 100 Most Influential People in the World in 2021.\n\nAdi Utarini led the breakthrough research of introducing Wolbachia bacteria in Aedes aegypti mosquitoes to suppress dengue fever (DBD) transmission. The research, which spanned years in Yogyakarta, successfully reduced dengue cases by 77%. Her perseverance in scientific research that has a real impact on saving millions of lives proves her outstanding scientific dedication.",
      avatar: "AU",
      bg: "bg-yellow-50",
      border: "border-yellow-200 hover:border-yellow-400",
      badgeColor: "bg-yellow-100 text-yellow-700 border-yellow-200",
      btnColor: "bg-yellow-50 text-yellow-600 hover:bg-yellow-500 hover:text-white border-yellow-100",
      avatarBg: "fefce8",
      avatarColor: "a16207",
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Adi_Utarini_VOA_%28cropped%29.jpg/500px-Adi_Utarini_VOA_%28cropped%29.jpg"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto pt-4 fade-in px-4 pb-12">
      <div className="text-center mb-10 md:mb-14 bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-[2.5rem] border-4 border-white shadow-lg max-w-3xl mx-auto">
        <div className="bg-green-100 text-green-600 w-20 h-20 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-game">
          <Icon icon="lucide:users" size={40} />
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-dark mb-4">
          {t.title}
        </h2>
        <p className="text-slate-600 font-bold text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {tokohData.map((tokoh, index) => (
          <div
            key={index}
            className={`rounded-[2rem] p-4 border-2 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col cursor-pointer transform hover:-translate-y-2 ${tokoh.bg} ${tokoh.border}`}
            onClick={() => setSelectedTokoh(tokoh)}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-square bg-white border-2 border-slate-100 mb-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <img
                src={tokoh.link}
                alt={tokoh.name}
                className="w-full h-full object-cover relative z-0"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `https://ui-avatars.com/api/?name=${tokoh.avatar}&background=${tokoh.avatarBg}&color=${tokoh.avatarColor}&size=200&font-size=0.4&bold=true`;
                }}
              />

              <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/80 transition-colors duration-300 flex items-center justify-center z-10">
                <div className="flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300">
                  <Icon
                    icon="lucide:book-open"
                    size={32}
                    className="drop-shadow-md mb-1"
                  />
                  <span className="font-bold text-sm">{t.viewDetail}</span>
                </div>
              </div>
            </div>
            <div className="text-center mt-auto flex flex-col h-full justify-between">
              <div>
                <span
                  className={`text-[10px] font-black px-2 py-0.5 rounded-md border uppercase tracking-wider mb-2 inline-block ${tokoh.badgeColor}`}
                >
                  {tokoh.role}
                </span>
                <h4 className="font-black text-slate-800 text-lg mb-1 leading-tight">
                  {tokoh.name}
                </h4>
                <p className="text-[11px] text-slate-500 font-medium leading-snug mb-4 line-clamp-3">
                  {tokoh.desc}
                </p>
              </div>
              <button
                className={`w-full py-2.5 rounded-xl text-sm font-bold uppercase tracking-wider transition-colors shadow-sm border ${tokoh.btnColor}`}
              >
                {t.viewDetail}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Detail Tokoh */}
      {selectedTokoh && (
        <div 
          className="fixed inset-0 bg-dark/70 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 md:p-6 fade-in duration-300"
          onClick={() => setSelectedTokoh(null)}
        >
          <div 
            className="bg-white rounded-[2.5rem] border-4 border-white shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative p-6 md:p-8 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedTokoh(null)}
              className="absolute top-4 right-4 bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 p-2.5 rounded-full transition-colors z-50 border border-slate-200/50 shadow-sm"
              aria-label={t.close}
            >
              <Icon icon="lucide:x" size={20} />
            </button>

            {/* Modal Header */}
            <div className="flex flex-col items-center text-center md:text-left md:flex-row gap-6 md:gap-8 mt-2 mb-6">
              {/* Profile Image inside Modal */}
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-[2rem] overflow-hidden bg-slate-50 border-4 border-slate-100 shadow-md shrink-0 flex items-center justify-center">
                <img
                  src={selectedTokoh.link}
                  alt={selectedTokoh.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://ui-avatars.com/api/?name=${selectedTokoh.avatar}&background=${selectedTokoh.avatarBg}&color=${selectedTokoh.avatarColor}&size=200&font-size=0.4&bold=true`;
                  }}
                />
              </div>

              {/* Title & Badge */}
              <div className="flex-1">
                <span className={`text-xs font-black px-3 py-1 rounded-lg border uppercase tracking-wider mb-3 inline-block ${selectedTokoh.badgeColor}`}>
                  {selectedTokoh.role}
                </span>
                <h3 className="text-3xl md:text-4xl font-black text-slate-800 leading-tight">
                  {selectedTokoh.name}
                </h3>
                <p className="text-sm font-medium text-slate-400 mt-1">
                  {t.detailTitle}
                </p>
              </div>
            </div>

            {/* Story Text */}
            <div className="bg-slate-50/50 rounded-3xl p-5 md:p-6 border border-slate-100 mb-6 max-h-[40vh] overflow-y-auto">
              <h4 className="font-black text-slate-700 text-lg mb-3 flex items-center gap-2">
                <Icon icon="lucide:book-open" className="text-primary" size={20} /> {t.storyHeader}
              </h4>
              <p className="text-slate-600 font-bold text-sm md:text-base leading-relaxed whitespace-pre-line text-justify">
                {selectedTokoh.story}
              </p>
            </div>

            {/* Modal Footer Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
              <button
                onClick={() => window.open(selectedTokoh.link, "_blank")}
                className={`flex-1 py-3.5 rounded-2xl text-sm md:text-base font-black uppercase tracking-wider transition-colors shadow-sm border flex items-center justify-center gap-2 ${selectedTokoh.btnColor}`}
              >
                {t.readWiki} <Icon icon="lucide:external-link" size={18} />
              </button>
              <button
                onClick={() => setSelectedTokoh(null)}
                className="py-3.5 px-8 rounded-2xl text-sm md:text-base font-black bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200 uppercase tracking-wider transition-colors"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameMagnitude;
