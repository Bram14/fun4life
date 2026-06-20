import React, { useState } from "react";
import Icon from "./Icon";

export const About = ({ navigate, lang = "id" }) => {
  const [activeTab, setActiveTab] = useState("app");

  const t = {
    id: {
      tabApp: "Tentang Aplikasi",
      tabSchool: "Profil Sekolah",
      tabDev: "Profil Pengembang",
      tagline: "Platform Bimbingan Konseling Digital Masa Kini.",
      titleApp: "Tentang Website",
      welcomeApp: "Selamat datang di Fun4Life. Platform Bimbingan Konseling Digital Masa Kini.",
      quoteApp: `"Transformasi layanan BK konvensional menjadi pengalaman digital yang menyenangkan. Kami hadir untuk menemani tumbuh kembang siswa dengan metode yang lebih segar, relevan, dan interaktif."`,
      advantagesTitle: "Keunggulan Website",
      adv1Title: "Game-Based Learning:",
      adv1Desc: " Pendekatan edukasi melalui permainan yang interaktif.",
      adv2Title: "Materi Adaptif:",
      adv2Desc: " Konten BK dikemas ringkas dan mudah dipahami.",
      adv3Title: "Akses Tanpa Batas:",
      adv3Desc: " Dapat digunakan kapan saja melalui Smartphone maupun Laptop.",
      commitTitle: "Komitmen Layanan",
      comm1Title: "Safe Space:",
      comm1Desc: " Lingkungan digital yang aman dan bebas penghakiman.",
      comm2Title: "User-Friendly:",
      comm2Desc: " Antarmuka sederhana dan intuitif.",
      comm3Title: "Active Engagement:",
      comm3Desc: " Mendorong partisipasi aktif siswa.",
      backgroundTitle: "Latar Belakang Pembuatan",
      backgroundDesc: "Diinisiasi oleh Mahasiswa Bimbingan Konseling sebagai langkah nyata dalam digitalisasi layanan BK di Indonesia.",
      contactDev: "Hubungi Pengembang",
      titleSchool: "Profil Sekolah",
      subSchool: "SMK Plus Darussurur Kota Cimahi",
      quoteSchool: `"Lembaga pendidikan kejuruan yang memadukan kurikulum nasional dengan nilai-nilai pesantren, berlokasi di Kota Cimahi. Kami berkomitmen mencetak lulusan yang unggul dalam IPTEK serta memiliki akhlak mulia."`,
      historyTitle: "Sejarah",
      histP1: "Yayasan Pondok Pesantren (YPP) Darussurur merupakan lembaga pendidikan Islam yang memiliki akar sejarah panjang dan peran strategis dalam pengembangan pendidikan berbasis keislaman di wilayah Cimahi dan sekitarnya. Cikal bakal berdirinya yayasan ini bermula pada tahun 1938, ketika seorang ulama kharismatik, KH Muhammad Yahya, mendirikan sebuah pondok pesantren di kawasan yang pada masa itu dikenal sebagai Kotif Cimahi, Kabupaten Bandung. Pendirian pesantren ini dilandasi oleh semangat dakwah Islam dan kepedulian yang tinggi terhadap pentingnya pendidikan sebagai sarana mencerdaskan umat serta membentuk generasi yang beriman, berilmu, dan berakhlak mulia.",
      histP2: "Pada awal perkembangannya, pesantren Darussurur berfokus pada pendidikan keagamaan dengan sistem pengajaran tradisional khas pesantren, seperti kajian kitab kuning, pembelajaran Al-Qur’an, serta pembinaan akhlak dan spiritual santri. Nilai-nilai keislaman, kedisiplinan, kesederhanaan, dan adab menjadi pondasi utama dalam setiap proses pendidikan yang berlangsung. Seiring dengan berjalannya waktu, pesantren ini semakin dikenal dan dipercaya oleh masyarakat sebagai lembaga pendidikan yang konsisten menjaga nilai-nilai Islam sekaligus responsif terhadap perkembangan zaman.",
      histP3: "Memasuki era modern dan meningkatnya kebutuhan masyarakat akan pendidikan formal yang terstruktur dan berkualitas, Yayasan Pondok Pesantren Darussurur mulai melakukan pengembangan kelembagaan. Pengembangan ini diwujudkan dengan mendirikan berbagai satuan pendidikan formal di bawah naungan yayasan, mulai dari Sekolah Dasar (SD) hingga Sekolah Menengah Pertama (SMP). Langkah ini merupakan bentuk komitmen yayasan dalam memberikan layanan pendidikan yang komprehensif, berkesinambungan, dan dapat diakses oleh masyarakat luas tanpa meninggalkan identitas pesantren sebagai basis utama pembentukan karakter peserta didik.",
      histP4: "Sebagai bentuk respons terhadap tuntutan dunia kerja dan kebutuhan akan pendidikan vokasi yang tetap berlandaskan nilai-nilai Islam, pada tahun 2010 Yayasan Pondok Pesantren Darussurur mendirikan SMK Plus Darussurur. Sekolah ini diprakarsai oleh K.H. M. Ali Tolhah Abu Hamid Yahya, dengan tujuan utama mencetak lulusan yang tidak hanya memiliki kompetensi keahlian sesuai bidangnya, tetapi juga memiliki kepribadian islami, etos kerja yang tinggi, serta akhlakul karimah. Kata “Plus” pada nama sekolah mencerminkan keunggulan dan kekhasan sekolah ini, yaitu integrasi antara pendidikan kejuruan, pendidikan karakter, dan nilai-nilai kepesantrenan.",
      histP5: "Sejak awal berdirinya, SMK Plus Darussurur menunjukkan perkembangan yang signifikan. Hal ini ditandai dengan dibukanya berbagai kompetensi keahlian yang disesuaikan dengan kebutuhan industri dan perkembangan teknologi, sekaligus mempertimbangkan potensi dan minat peserta didik. Adapun kompetensi keahlian yang telah dibuka secara bertahap antara lain:",
      histP6: "Pembukaan program keahlian tersebut menunjukkan komitmen sekolah dalam menyiapkan lulusan yang siap bersaing di dunia kerja maupun melanjutkan pendidikan ke jenjang yang lebih tinggi, tanpa mengesampingkan pembentukan karakter dan nilai spiritual.",
      histP7: "Salah satu ciri khas utama sekaligus keunggulan SMK Plus Darussurur adalah penerapan sistem pemisahan kelas antara siswa laki-laki dan perempuan. Kebijakan ini diterapkan secara konsisten sebagai bagian dari penerapan nilai-nilai pesantren dalam lingkungan pendidikan formal. Pemisahan kelas bertujuan untuk menjaga adab pergaulan sesuai ajaran Islam, meminimalkan distraksi dalam proses pembelajaran, serta menciptakan suasana belajar yang lebih fokus, aman, dan kondusif. Selain itu, sistem ini diharapkan dapat mendukung perkembangan akademik dan psikososial peserta didik secara optimal dalam lingkungan yang tertib dan berlandaskan nilai moral.",
      histP8: "Dengan perpaduan antara pendidikan vokasi, nilai-nilai keislaman, dan sistem pembinaan karakter yang kuat, Yayasan Pondok Pesantren Darussurur melalui SMK Plus Darussurur terus berupaya menjadi lembaga pendidikan yang unggul, relevan, dan berkontribusi nyata dalam mencetak generasi muda yang siap menghadapi tantangan global tanpa kehilangan jati diri keislamannya.",
      visionTitle: "Visi",
      visionDesc: "“Menjadikan SMK Plus Darussurur unggul di bidang Ilmu Pengetahuan dan Teknologi (IPTEK) dengan berlandaskan Akhlaqul Karimah.”",
      missionTitle: "Misi",
      mission1: "Menumbuhkan sikap penghayatan dan pengamalan ajaran ilmu agama dalam kehidupan sehari-hari.",
      mission2: "Membekali para peserta didik dengan Ilmu Pengetahuan dan teknologi, membiasakan kedisiplinan dalam waktu, belajar, beribadah dan penampilan (performance).",
      mission3: "Pembiasaan sikap dan prilaku positif, melalui pelaksanaan proses Pendidikan baik intrakurikuler maupun ekstrakurikuler.",
      locationTitle: "Lokasi & Kontak",
      locationDesc: "Jl. Nanjung Kp. Panyaweuyan RT 02/13\nKel. Utama Kec. Cimahi Selatan\nKota Cimahi",
      titleDev: "Marchella Aurelia",
      subDev: "Mahasiswa BK IKIP Siliwangi",
      descDev: "Marchella Aurelia merupakan mahasiswa Program Studi Bimbingan dan Konseling IKIP Siliwangi sekaligus pencipta dan pengembang website layanan bimbingan dan konseling interaktif berbasis game. Website ini digagas sebagai bentuk inovasi media layanan BK yang menyesuaikan dengan karakteristik peserta didik di era digital, khususnya siswa Sekolah Menengah Kejuruan (SMK).",
      motivationDev: "Motivasi & Tujuan",
      motivationDesc: "Sebagai pencipta, Marchella memiliki ketertarikan pada pengembangan media bimbingan dan konseling berbasis digital yang mampu meningkatkan keterlibatan, motivasi, serta pemahaman diri peserta didik. Pengembangan website ini juga menjadi bagian dari upaya akademik dalam menyelesaikan tugas akhir (skripsi) pada Program Studi Bimbingan dan Konseling.",
      hopeDev: "Harapan",
      hopeDesc: "Melalui website ini, pencipta berharap layanan bimbingan dan konseling dapat disajikan secara lebih menarik, interaktif, dan bermakna, sehingga mampu mendukung perkembangan pribadi peserta didik, khususnya dalam aspek pemahaman diri dan efikasi diri."
    },
    en: {
      tabApp: "About App",
      tabSchool: "School Profile",
      tabDev: "Developer Profile",
      tagline: "Today's Digital Guidance Counseling Platform.",
      titleApp: "About Website",
      welcomeApp: "Welcome to Fun4Life. Today's Digital Guidance Counseling Platform.",
      quoteApp: `"Transforming conventional guidance counseling services into an enjoyable digital experience. We are here to accompany students' development with a fresher, more relevant, and interactive method."`,
      advantagesTitle: "Website Advantages",
      adv1Title: "Game-Based Learning:",
      adv1Desc: " An educational approach through interactive games.",
      adv2Title: "Adaptive Material:",
      adv2Desc: " Counseling content packaged concisely and easily understood.",
      adv3Title: "Unlimited Access:",
      adv3Desc: " Can be used anytime via Smartphone or Laptop.",
      commitTitle: "Service Commitment",
      comm1Title: "Safe Space:",
      comm1Desc: " A safe and judgment-free digital environment.",
      comm2Title: "User-Friendly:",
      comm2Desc: " Simple and intuitive interface.",
      comm3Title: "Active Engagement:",
      comm3Desc: " Encourages active student participation.",
      backgroundTitle: "Development Background",
      backgroundDesc: "Initiated by Guidance Counseling Students as a real step towards digitalizing guidance counseling services in Indonesia.",
      contactDev: "Contact Developer",
      titleSchool: "School Profile",
      subSchool: "SMK Plus Darussurur Cimahi City",
      quoteSchool: `"A vocational education institution blending national curriculum with Islamic boarding school values, located in Cimahi City. We are committed to producing graduates excelling in Science and Technology and possessing noble character."`,
      historyTitle: "History",
      histP1: "The Darussurur Islamic Boarding School Foundation (YPP) is an Islamic educational institution with a long history and a strategic role in developing Islamic-based education in the Cimahi region and its surroundings. The seed of this foundation's establishment began in 1938, when a charismatic scholar, KH Muhammad Yahya, founded an Islamic boarding school in the area then known as Kotif Cimahi, Bandung Regency. The establishment was driven by a spirit of Islamic preaching and a high concern for education as a means to enlighten the community and form a generation that is faithful, knowledgeable, and of noble character.",
      histP2: "In its early development, the Darussurur boarding school focused on religious education with a traditional boarding school teaching system, such as yellow book studies, Al-Qur'an learning, and character and spiritual coaching for students. Islamic values, discipline, simplicity, and manners became the main foundation in every educational process that took place. Over time, this boarding school became increasingly well-known and trusted by the public as an educational institution consistently preserving Islamic values while remaining responsive to modern developments.",
      histP3: "Entering the modern era and the increasing community need for structured and quality formal education, the Darussurur Islamic Boarding School Foundation began institutional development. This development was realized by establishing various formal education units under the foundation, from Elementary School (SD) to Junior High School (SMP). This step represents the foundation's commitment to providing comprehensive and continuous educational services accessible to the wider community without abandoning the boarding school identity as the primary base for student character building.",
      histP4: "As a response to the demands of the working world and the need for vocational education still based on Islamic values, in 2010 the Darussurur Islamic Boarding School Foundation established SMK Plus Darussurur. The school was initiated by K.H. M. Ali Tolhah Abu Hamid Yahya, with the main goal of producing graduates who not only possess vocational expertise in their fields but also have an Islamic personality, a high work ethic, and noble character. The word 'Plus' in the school's name reflects its excellence and uniqueness, namely the integration of vocational education, character building, and Islamic boarding school values.",
      histP5: "Since its inception, SMK Plus Darussurur has shown significant progress. This is marked by the opening of various vocational expertise programs adapted to industrial needs and technological developments, while also considering students' potential and interests. The programs opened gradually include:",
      histP6: "The opening of these programs shows the school's commitment to preparing graduates ready to compete in the working world or continue their education to a higher level, without neglecting character and spiritual value formation.",
      histP7: "One of the main characteristics and advantages of SMK Plus Darussurur is the implementation of segregated classes between male and female students. This policy is consistently applied as part of practicing boarding school values within the formal education environment. Class segregation aims to maintain social etiquette in accordance with Islamic teachings, minimize distractions in the learning process, and create a more focused, safe, and conducive learning environment. Furthermore, this system is expected to support students' academic and psychosocial development optimally in an orderly environment based on moral values.",
      histP8: "With the combination of vocational education, Islamic values, and a strong character-building system, the Darussurur Islamic Boarding School Foundation through SMK Plus Darussurur continues to strive to be an excellent, relevant educational institution making a real contribution to producing a younger generation ready to face global challenges without losing their Islamic identity.",
      visionTitle: "Vision",
      visionDesc: "“To make SMK Plus Darussurur excellent in the field of Science and Technology (IPTEK) based on Akhlaqul Karimah (Noble Character).”",
      missionTitle: "Mission",
      mission1: "Cultivating appreciation and practice of religious teachings in daily life.",
      mission2: "Equipping students with Science and Technology, cultivating discipline in time, learning, worship, and appearance (performance).",
      mission3: "Habituating positive attitudes and behaviors through both intra-curricular and extra-curricular education processes.",
      locationTitle: "Location & Contact",
      locationDesc: "Jl. Nanjung Kp. Panyaweuyan RT 02/13\nUtama, South Cimahi\nCimahi City",
      titleDev: "Marchella Aurelia",
      subDev: "Guidance Counseling Student",
      descDev: "Marchella Aurelia is a student of the Guidance and Counseling Study Program at IKIP Siliwangi as well as the creator and developer of this game-based interactive guidance and counseling service website. This website was conceived as an innovation in counseling media to adapt to the characteristics of students in the digital era, particularly vocational high school (SMK) students.",
      motivationDev: "Motivation & Goals",
      motivationDesc: "As the creator, Marchella has an interest in developing digital-based guidance and counseling media capable of increasing student engagement, motivation, and self-understanding. The development of this website is also part of her academic work in completing her final project (thesis) in the Guidance and Counseling Study Program.",
      hopeDev: "Expectations",
      hopeDesc: "Through this website, the creator hopes that guidance and counseling services can be presented in a more engaging, interactive, and meaningful way, thus supporting the personal development of students, especially in aspects of self-understanding and self-efficacy."
    }
  }[lang];

  const fotoSekolahURL =
    "https://lh3.googleusercontent.com/pw/AP1GczN3Hv6EXAaU65jKG-QbfShO0obtpUm1dPiNThVb0xobWLcMCixpfNMMz8amBkMCUq6J8v8g3SIf9UnS-tGu4YwijbXkmqgtlIUwkP6icTbrg0WKq9worKrgNvnbSo6Nwj1g5SEcbK9crPG6GcyS3rFE=w320-h320-s-no-gm?authuser=0";
  const backgroundSekolahURL =
    "https://lh3.googleusercontent.com/pw/AP1GczP2TYOfwrLms7WnZV8FLEi1MGzSp3__zRl8ABz7-FSaqLl9PCVJ02_ToyQzYyQbOqP6Ac_4mh6yxJJrhsb7OALj_msnK8EvwJpJ7NQke52ZsRoHMJNeaAcymd4u8OUvmKraW68PL4fYNzdvbNU-i-bz=w700-h466-s-no-gm?authuser=0";
  const fotoPengembangURL =
    "https://lh3.googleusercontent.com/pw/AP1GczOYV7O8CIhv9m4y4Iz0McWQkLymY4xQCQULSQUY3bq6xFOJP8C0WBEJkx1fxCjmojxDsJCtMeW7F1XWfYEWMfajm_HpntoksXyL1ETz56p6P1f_3VYNnYo314EIo9Yy2Zuc10pRpTIr_y42HgjuCDE_=w799-h812-s-no-gm?authuser=0";

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 fade-in">
      <div className="flex justify-center mb-8 overflow-x-auto">
        <div className="bg-white p-1.5 rounded-2xl border-2 border-purple-100 shadow-sm flex whitespace-nowrap">
          <button
            onClick={() => setActiveTab("app")}
            className={`px-4 md:px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === "app" ? "bg-primary text-white shadow-md" : "text-slate-500 hover:text-primary"}`}
          >
            <Icon icon="lucide:info" size={18} />
            {t.tabApp}
          </button>
          <button
            onClick={() => setActiveTab("school")}
            className={`px-4 md:px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === "school" ? "bg-green-500 text-white shadow-md" : "text-slate-500 hover:text-green-600"}`}
          >
            <Icon icon="lucide:graduation-cap" size={18} /> {t.tabSchool}
          </button>
          <button
            onClick={() => setActiveTab("developer")}
            className={`px-4 md:px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === "developer" ? "bg-indigo-500 text-white shadow-md" : "text-slate-500 hover:text-indigo-600"}`}
          >
            <Icon icon="lucide:user-circle" size={18} /> {t.tabDev}
          </button>
        </div>
      </div>

      <div className="bg-white/90 backdrop-blur-xl rounded-[3rem] p-8 md:p-12 shadow-xl border-4 border-white min-h-[600px]">
        {activeTab === "app" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-12">
              <div className="bg-purple-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-primary shadow-game border-4 border-white">
                <Icon icon="lucide:info" size={48} />
              </div>
              <div className="inline-block bg-purple-100 text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wide mb-3 border-2 border-purple-200">
                {lang === "id" ? "Karya Mahasiswa" : "Student Work"}
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-dark mb-4">
                {t.titleApp}
              </h2>
              <p className="text-slate-600 text-lg font-medium">
                {t.welcomeApp}
              </p>
            </div>

            <div className="space-y-12 text-slate-600">
              <div className="bg-slate-50 p-8 rounded-[2.5rem] text-center border-2 border-slate-100">
                <p className="leading-relaxed text-lg font-medium text-slate-700 italic">
                  {t.quoteApp}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-8 rounded-[2.5rem] border-2 border-purple-100 shadow-sm flex flex-col h-full hover:shadow-lg transition-shadow">
                  <h3 className="font-bold text-primary mb-6 flex items-center justify-center gap-2 text-xl md:text-2xl text-center">
                    <Icon icon="lucide:award" size={24} /> {t.advantagesTitle}
                  </h3>
                  <ul className="space-y-4 text-sm flex-grow font-bold">
                    <li className="flex gap-3 items-start">
                      <Icon
                        icon="lucide:check-circle"
                        className="text-green-500 shrink-0 mt-0.5"
                      />
                      <span>
                        <b>{t.adv1Title}</b>{t.adv1Desc}
                      </span>
                    </li>
                    <li className="flex gap-3 items-start">
                      <Icon
                        icon="lucide:check-circle"
                        className="text-green-500 shrink-0 mt-0.5"
                      />
                      <span>
                        <b>{t.adv2Title}</b>{t.adv2Desc}
                      </span>
                    </li>
                    <li className="flex gap-3 items-start">
                      <Icon
                        icon="lucide:check-circle"
                        className="text-green-500 shrink-0 mt-0.5"
                      />
                      <span>
                        <b>{t.adv3Title}</b>{t.adv3Desc}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] border-2 border-yellow-100 shadow-sm flex flex-col h-full hover:shadow-lg transition-shadow">
                  <h3 className="font-bold text-yellow-600 mb-6 flex items-center justify-center gap-2 text-xl md:text-2xl text-center">
                    <Icon icon="lucide:star" size={24} /> {t.commitTitle}
                  </h3>
                  <ul className="space-y-4 text-sm flex-grow font-bold">
                    <li className="flex gap-3 items-start">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full mt-1.5 shrink-0"></span>
                      <span>
                        <b>{t.comm1Title}</b>{t.comm1Desc}
                      </span>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full mt-1.5 shrink-0"></span>
                      <span>
                        <b>{t.comm2Title}</b>{t.comm2Desc}
                      </span>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full mt-1.5 shrink-0"></span>
                      <span>
                        <b>{t.comm3Title}</b>{t.comm3Desc}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-dark p-8 rounded-[2.5rem] text-center text-white relative overflow-hidden shadow-game">
                <div className="absolute top-0 right-0 p-12 opacity-10">
                  <Icon icon="lucide:rocket" size={150} />
                </div>
                <div className="relative z-10">
                  <h3 className="font-bold text-2xl md:text-3xl mb-4 text-center">
                    {t.backgroundTitle}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6 max-w-2xl mx-auto font-bold">
                    {t.backgroundDesc}
                  </p>
                  <button
                    onClick={() => navigate("contact")}
                    className="game-card bg-white text-dark px-6 py-3 rounded-2xl font-bold hover:bg-primary hover:text-white transition inline-flex items-center gap-2 text-sm border-b-4 border-slate-300 hover:border-b-primaryHover"
                  >
                    <Icon icon="lucide:mail" size={16} /> {t.contactDev}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "school" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-10">
              <div className="w-32 h-32 rounded-3xl mx-auto mb-6 shadow-game border-4 border-white overflow-hidden bg-green-100 flex items-center justify-center relative group">
                <img
                  src={fotoSekolahURL}
                  alt="SMK Plus Darussurur Kota Cimahi"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/400x400/dcfce7/166534?text=No+Image";
                  }}
                />
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-dark mb-2">
                {t.titleSchool}
              </h2>
              <p className="text-green-600 font-bold uppercase tracking-wider text-sm">
                {t.subSchool}
              </p>
            </div>

            <div
              className="relative p-8 rounded-[2.5rem] border-4 border-white overflow-hidden shadow-game mb-8 min-h-[300px] flex items-center justify-center group"
              style={{
                backgroundImage: `url(${backgroundSekolahURL})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-900/85 to-green-800/75 transition-all duration-500"></div>

              <div className="absolute top-[-20px] right-[-20px] opacity-10 text-white pointer-events-none rotate-12">
                <Icon icon="lucide:graduation-cap" size={200} />
              </div>

              <div className="relative z-10 text-center w-full">
                <div className="bg-white/10 backdrop-blur-none p-6 rounded-3xl border border-white/20 shadow-lg">
                  <p className="text-white text-lg font-bold leading-relaxed drop-shadow-md">
                    {t.quoteSchool}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border-2 border-green-100 shadow-sm mb-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5 text-green-600 pointer-events-none">
                <Icon icon="lucide:history" size={120} />
              </div>
              <h3 className="font-black text-2xl md:text-3xl text-green-800 mb-6 flex items-center justify-center gap-3 relative z-10 text-center">
                <div className="bg-green-100 p-2 rounded-xl">
                  <Icon icon="lucide:scroll" size={24} />
                </div>
                {t.historyTitle}
              </h3>
              <div className="space-y-4 text-slate-600 text-sm md:text-base font-medium leading-relaxed relative z-10 text-justify">
                <p>{t.histP1}</p>
                <p>{t.histP2}</p>
                <p>{t.histP3}</p>
                <p>{t.histP4}</p>
                <p>{t.histP5}</p>

                <ul className="list-disc list-inside pl-4 space-y-1 bg-green-50 p-4 rounded-xl border border-green-100 font-bold text-slate-700">
                  <li>
                    <b>{lang === "id" ? "Tahun 2010:" : "Year 2010:"}</b> {lang === "id" ? "Otomatisasi dan Tata Kelola Perkantoran (OTKP)" : "Office Automation and Governance (OTKP)"}
                  </li>
                  <li>
                    <b>{lang === "id" ? "Tahun 2012:" : "Year 2012:"}</b> {lang === "id" ? "Teknik Komputer dan Jaringan (TKJ)" : "Computer and Network Engineering (TKJ)"}
                  </li>
                  <li>
                    <b>{lang === "id" ? "Tahun 2016:" : "Year 2016:"}</b> {lang === "id" ? "Elektronika Industri (EIND)" : "Industrial Electronics (EIND)"}
                  </li>
                  <li>
                    <b>{lang === "id" ? "Tahun 2018:" : "Year 2018:"}</b> {lang === "id" ? "Tata Busana (TABUS)" : "Fashion Design (TABUS)"}
                  </li>
                </ul>

                <p>{t.histP6}</p>
                <p>{t.histP7}</p>
                <p>{t.histP8}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-[2rem] border-2 border-green-200 shadow-sm flex flex-col items-center text-center hover:border-green-400 transition-colors">
                <div className="bg-green-100 p-3 rounded-full text-green-600 mb-4">
                  <Icon icon="lucide:target" size={28} />
                </div>
                <h3 className="font-black text-xl md:text-2xl text-green-800 mb-3 text-center">
                  {t.visionTitle}
                </h3>
                <p className="text-slate-600 text-sm font-bold leading-relaxed">
                  {t.visionDesc}
                </p>
              </div>

              <div className="bg-white p-6 rounded-[2rem] border-2 border-green-200 shadow-sm flex flex-col items-center text-center hover:border-green-400 transition-colors">
                <div className="bg-green-100 p-3 rounded-full text-green-600 mb-4">
                  <Icon icon="lucide:list-checks" size={28} />
                </div>
                <h3 className="font-black text-xl md:text-2xl text-green-800 mb-3 text-center">
                  {t.missionTitle}
                </h3>
                <ul className="text-slate-600 text-sm font-bold leading-relaxed space-y-3 text-left list-disc list-outside px-4 w-full">
                  <li>{t.mission1}</li>
                  <li>{t.mission2}</li>
                  <li>{t.mission3}</li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 rounded-[2rem] border-2 border-green-200 shadow-sm text-center">
              <h4 className="font-black text-green-800 mb-2 flex items-center justify-center gap-2 text-xl md:text-2xl">
                <Icon icon="lucide:map-pin" size={24} /> {t.locationTitle}
              </h4>
              <p className="text-slate-600 font-bold mb-6 whitespace-pre-line">
                {t.locationDesc}
              </p>

              <div className="flex justify-center gap-4 pt-6 border-t-2 border-green-100">
                <a
                  href="https://www.instagram.com/smkdarussurur_official/#"
                  target="_blank"
                  className="w-12 h-12 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center hover:bg-pink-500 hover:text-white transition-all shadow-sm border-2 border-pink-200 hover:scale-110"
                  title="Instagram"
                >
                  <Icon icon="cib:instagram" size={24} />
                </a>
                <a
                  href="https://api.whatsapp.com/send/?phone=6283174871460&text&type=phone_number&app_absent=0"
                  target="_blank"
                  className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center hover:bg-green-500 hover:text-white transition-all shadow-sm border-2 border-green-200 hover:scale-110"
                  title="WhatsApp"
                >
                  <Icon icon="cib:whatsapp" size={24} />
                </a>
                <a
                  href="https://mail.google.com/mail/u/0/?fs=1&tf=cm&source=mailto&to=info@smkplusdarussurur.sch.id"
                  target="_blank"
                  className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all shadow-sm border-2 border-blue-200 hover:scale-110"
                  title="Kirim Email"
                >
                  <Icon icon="lucide:mail" size={24} />
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === "developer" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-10">
              <div className="w-36 h-36 rounded-full mx-auto mb-6 shadow-game border-4 border-white overflow-hidden bg-indigo-100 flex items-center justify-center relative group">
                <img
                  src={fotoPengembangURL}
                  alt="Marchella Aurelia"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/400x400/e0e7ff/4338ca?text=Foto+Marchella";
                  }}
                />
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-dark mb-2">
                {t.titleDev}
              </h2>
              <div className="inline-flex items-center gap-2 bg-indigo-50 px-4 py-1.5 rounded-full border border-indigo-100">
                <Icon
                  icon="lucide:graduation-cap"
                  size={16}
                  className="text-indigo-500"
                />
                <p className="text-indigo-600 font-bold uppercase tracking-wider text-xs md:text-sm">
                  {t.subDev}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-indigo-50 p-8 rounded-[2.5rem] border-2 border-indigo-100 relative overflow-hidden shadow-sm">
                <div className="absolute top-0 right-0 p-6 opacity-5 text-indigo-600 pointer-events-none">
                  <Icon icon="lucide:code-2" size={180} />
                </div>

                <div className="relative z-10 space-y-6">
                  <p className="text-slate-700 text-lg font-medium leading-relaxed text-center">
                    <span className="font-bold text-indigo-700">
                      {t.titleDev}
                    </span>{" "}
                    {t.descDev}
                  </p>

                  <div className="bg-white p-6 rounded-[2rem] border-2 border-indigo-200/50 shadow-sm text-center">
                    <h3 className="font-bold text-indigo-800 mb-3 flex items-center justify-center gap-2 text-xl">
                      <Icon icon="lucide:lightbulb" size={20} /> {t.motivationDev}
                    </h3>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                      {t.motivationDesc}
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-[2rem] border-2 border-indigo-200/50 shadow-sm text-center">
                    <h3 className="font-bold text-indigo-800 mb-3 flex items-center justify-center gap-2 text-xl">
                      <Icon icon="lucide:heart-handshake" size={20} /> {t.hopeDev}
                    </h3>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                      {t.hopeDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default About;
