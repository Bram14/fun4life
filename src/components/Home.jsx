import React, { useState, useEffect } from "react";
import Icon from "./Icon";
import Card from "./Card";

export const Home = ({ navigate, searchTerm, setSearchTerm, lang = "id" }) => {
  const [textIndex, setTextIndex] = useState(0);

  const t = {
    id: {
      welcome: "Selamat Datang di Fun4Life",
      typing: "Di sini kamu bisa menemukan Materi & Game Seru Seputar BK!",
      searchPlaceholder: "Cari materi atau game...",
      noResults: "Tidak ada hasil",
      tryAnotherKeyword: "Coba kata kunci lain ya!",
      chooseAdventure: "Pilih Petualanganmu",
      startAdventure: "Mulai Petualangan",
      locked: "Terkunci",
      curhatTitle: "Curhat Anonym",
      curhatSubtitle: "RAHASIA!",
      curhatDesc: "Punya rahasia? Cerita di sini aja!",
      curhatSubdesc: "Identitasmu aman terjaga 100% 🔒",
      curhatButton: "Mulai Cerita",
      refleksiTitle: "Ruang Refleksi",
      refleksiDesc: "Tulis perasaan, pikiran, dan pengalamanmu hari ini.",
      refleksiButton: "Mulai Refleksi",
      moodTitle: "Mood Hari Ini",
      moodSubtitle: "Bagaimana perasaanmu hari ini?",
      helpCenter: "Pusat Bantuan",
      services: {
        "bidang-pribadi": { title: "Bidang Pribadi", desc: "Pengembangan Jati Diri" },
        "bidang-sosial": { title: "Bidang Sosial", desc: "Interaksi & Hubungan" },
        "bidang-belajar": { title: "Bidang Belajar", desc: "Strategi Belajar" },
        "bidang-karir": { title: "Bidang Karir", desc: "Masa Depan" },
      },
      helpItems: {
        about: "Tentang Website",
        contact: "Kontak",
      }
    },
    en: {
      welcome: "Welcome to Fun4Life",
      typing: "Here you can find fun Materials & Games about Guidance Counseling!",
      searchPlaceholder: "Search materials or games...",
      noResults: "No results found",
      tryAnotherKeyword: "Try another keyword!",
      chooseAdventure: "Choose Your Adventure",
      startAdventure: "Start Adventure",
      locked: "Locked",
      curhatTitle: "Anonymous Chat",
      curhatSubtitle: "SECRET!",
      curhatDesc: "Have secrets? Vent them out here!",
      curhatSubdesc: "Your identity is 100% safe and secure 🔒",
      curhatButton: "Start Chat",
      refleksiTitle: "Reflection Room",
      refleksiDesc: "Write down your feelings, thoughts, and experiences today.",
      refleksiButton: "Start Reflection",
      moodTitle: "Today's Mood",
      moodSubtitle: "How are you feeling today?",
      helpCenter: "Help Center",
      services: {
        "bidang-pribadi": { title: "Personal Area", desc: "Self Development & Identity" },
        "bidang-sosial": { title: "Social Area", desc: "Interaction & Relationships" },
        "bidang-belajar": { title: "Learning Area", desc: "Study Strategies & Success" },
        "bidang-karir": { title: "Career Area", desc: "Interests, Talents & Future" },
      },
      helpItems: {
        about: "About Website",
        contact: "Contact",
      }
    }
  }[lang];

  const fullText = t.typing;

  useEffect(() => {
    setTextIndex(0);
  }, [lang]);

  useEffect(() => {
    if (textIndex < fullText.length) {
      const timeout = setTimeout(() => setTextIndex(textIndex + 1), 40);
      return () => clearTimeout(timeout);
    }
  }, [textIndex, fullText]);

  const services = [
    {
      id: "bidang-pribadi",
      title: t.services["bidang-pribadi"].title,
      desc: t.services["bidang-pribadi"].desc,
      color: "purple",
      icon: "lucide:smile-plus",
      route: "bidang-pribadi",
      status: "unlocked",
      decos: [
        {
          icon: "lucide:crown",
          className: "top-3 right-3",
          delay: "0s",
          size: 24,
        },
      ],
    },
    {
      id: "bidang-sosial",
      title: t.services["bidang-sosial"].title,
      desc: t.services["bidang-sosial"].desc,
      color: "blue",
      icon: "lucide:message-circle-heart",
      route: "feature-locked",
      xp: "500 XP",
      status: "locked",
      decos: [
        {
          icon: "lucide:heart",
          className: "top-3 left-3",
          delay: "0.5s",
          size: 22,
        },
      ],
    },
    {
      id: "bidang-belajar",
      title: t.services["bidang-belajar"].title,
      desc: t.services["bidang-belajar"].desc,
      color: "green",
      icon: "lucide:brain-circuit",
      route: "feature-locked",
      xp: "1000 XP",
      status: "locked",
      decos: [
        {
          icon: "lucide:book-open",
          className: "top-2 inset-x-0 mx-auto w-fit",
          delay: "0.2s",
          size: 24,
        },
      ],
    },
    {
      id: "bidang-karir",
      title: t.services["bidang-karir"].title,
      desc: t.services["bidang-karir"].desc,
      color: "pink",
      icon: "lucide:rocket",
      route: "feature-locked",
      xp: "2000 XP",
      status: "locked",
      decos: [
        {
          icon: "lucide:compass",
          className: "top-3 left-3",
          delay: "0.8s",
          size: 24,
        },
      ],
    },
  ];

  const helpItems = [
    {
      id: "about",
      title: t.helpItems.about,
      icon: "lucide:info",
      route: "about",
    },
    {
      id: "contact",
      title: t.helpItems.contact,
      icon: "lucide:phone",
      route: "contact",
    },
  ];

  const filteredServices = services.filter(
    (s) =>
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredHelp = helpItems.filter((h) =>
    h.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const hasResults = filteredServices.length > 0 || filteredHelp.length > 0;

  return (
    <div className="flex flex-col items-center w-full">
      {!searchTerm && (
        <div className="text-center mb-10 md:mb-16 space-y-4 md:space-y-6 pt-4">
          <div className="inline-block animate-float">
            <div className="bg-white p-5 rounded-3xl shadow-game border-2 border-white text-primary transform rotate-3">
              <Icon icon="lucide:sparkles" size={56} />
            </div>
          </div>
          <div>
            <h1 className="text-5xl md:text-7xl font-black text-primary tracking-tight drop-shadow-sm mb-3 px-2">
              {t.welcome}
            </h1>
            <p className="text-slate-500 font-bold text-xl md:text-3xl min-h-[64px] md:min-h-[32px] px-4 leading-relaxed">
              {fullText.substring(0, textIndex)}
              <span className="typing-cursor"></span>
            </p>
          </div>
          <div className="md:hidden w-full max-w-xs mx-auto mt-6">
            <div className="relative group">
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                className="w-full pl-12 pr-4 py-3.5 bg-white rounded-2xl shadow-sm border-2 border-purple-100 focus:border-primary transition-all outline-none text-lg font-medium text-slate-700"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary">
                <Icon icon="lucide:search" size={24} />
              </div>
            </div>
          </div>
        </div>
      )}

      {searchTerm && !hasResults && (
        <div className="text-center py-20 opacity-70">
          <div className="bg-white p-6 rounded-full w-fit mx-auto mb-4 shadow-sm border-2 border-slate-100">
            <Icon
              icon="lucide:search-x"
              className="text-slate-400"
              size={56}
            />
          </div>
          <h3 className="text-2xl font-bold text-dark">
            {t.noResults}
          </h3>
          <p className="text-slate-400 text-lg mt-1 font-medium">
            {t.tryAnotherKeyword}
          </p>
        </div>
      )}

      {filteredServices.length > 0 && (
        <div className="w-full mb-12 md:mb-16 fade-in max-w-5xl">
          {!searchTerm && (
            <h2 className="text-3xl md:text-5xl font-black text-dark text-center mb-8 md:mb-12 uppercase tracking-wider flex items-center justify-center gap-3">
              <Icon icon="lucide:swords" className="text-primary" /> {t.chooseAdventure}
            </h2>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {filteredServices.map((s) => (
              <div
                key={s.id}
                onClick={() =>
                  s.route === "feature-locked"
                    ? navigate("feature-locked", s)
                    : navigate(s.route)
                }
                className="game-card bg-white rounded-[2.5rem] border-2 border-slate-100 p-5 flex flex-col items-center justify-between shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-purple-200 transition-all duration-300 group cursor-pointer border-b-[8px]"
              >
                <div className="w-full flex flex-col items-center text-center h-full relative">
                  {s.decos &&
                    s.decos.map((deco, idx) => (
                      <div
                        key={idx}
                        className={`absolute animate-float ${deco.className} ${s.color === "purple" ? "text-purple-300/60" : s.color === "blue" ? "text-blue-300/60" : s.color === "green" ? "text-green-300/60" : "text-pink-300/60"}`}
                        style={{ animationDelay: deco.delay }}
                      >
                        <Icon icon={deco.icon} size={deco.size} />
                      </div>
                    ))}
                  <div className="w-full flex justify-end items-center mb-4 relative z-20 min-h-[24px]">
                    {s.status === "locked" ? (
                      <div className="bg-slate-200 p-1 rounded-full">
                        <Icon
                          icon="lucide:lock"
                          className="text-slate-400"
                          size={16}
                        />
                      </div>
                    ) : s.xp ? (
                      <span className="text-[10px] font-bold text-slate-400 bg-white px-2 py-1 rounded-full border border-slate-100 shadow-sm flex items-center gap-1">
                        <Icon
                          icon="lucide:gem"
                          size={10}
                          className="text-yellow-400"
                        />
                        {s.xp}
                      </span>
                    ) : null}
                  </div>
                  <div
                    className={`
                      relative w-24 h-24 mb-4 flex items-center justify-center rounded-[2rem] group-hover:scale-110 transition-transform duration-300 shadow-lg border-4 border-white 
                      ${s.color === "purple" ? "bg-purple-400 shadow-purple-200" : s.color === "blue" ? "bg-blue-400 shadow-blue-200" : s.color === "green" ? "bg-green-400 shadow-green-200" : "bg-pink-400 shadow-pink-200"}
                    `}
                  >
                    <div className="text-white drop-shadow-md">
                      <Icon icon={s.icon} size={48} />
                    </div>
                    <div className="absolute top-2 right-4 w-4 h-4 bg-white opacity-30 rounded-full blur-[2px]"></div>
                  </div>
                  <h3
                    className={`text-2xl font-black mb-0 leading-none tracking-tight ${s.color === "purple" ? "text-purple-600" : s.color === "blue" ? "text-blue-600" : s.color === "green" ? "text-green-600" : "text-pink-600"}`}
                  >
                    {s.title}
                  </h3>
                  <p className="text-slate-500 text-sm font-bold leading-tight mb-6 px-1 z-20 relative mt-3">
                    {s.desc}
                  </p>
                  <div
                    className={`
                      w-full mt-auto py-3 rounded-xl font-black text-sm uppercase tracking-wide flex items-center justify-center gap-2 transition-all shadow-sm border-b-4 z-20 relative 
                      ${s.status === "locked" ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed" : s.color === "purple" ? "bg-purple-100 text-purple-600 border-purple-200 group-hover:bg-purple-500 group-hover:text-white group-hover:border-purple-600" : s.color === "blue" ? "bg-blue-100 text-blue-600 border-blue-200 group-hover:bg-blue-500 group-hover:text-white group-hover:border-blue-600" : s.color === "green" ? "bg-green-100 text-green-600 border-green-200 group-hover:bg-green-500 group-hover:text-white group-hover:border-green-600" : "bg-pink-100 text-pink-600 border-pink-200 group-hover:bg-pink-500 group-hover:text-white group-hover:border-pink-600"}
                    `}
                  >
                    {s.status === "locked" ? t.locked : t.startAdventure}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!searchTerm && (
        <>
          {/* CURHAT ANONYM */}
          <div className="w-full max-w-5xl mb-6 md:mb-8 fade-in">
            <div
              onClick={() => navigate("curhat-anonym")}
              className="relative overflow-hidden bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 rounded-[2.5rem] p-1.5 shadow-xl cursor-pointer group transform transition-all hover:scale-[1.02] hover:shadow-2xl"
            >
              <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-[2.2rem] pointer-events-none">
                <div className="absolute top-[-20%] right-[-10%] text-white/20 animate-float-delayed">
                  <Icon icon="lucide:cloud" size={140} />
                </div>
                <div className="absolute bottom-[-20%] left-[-5%] text-white/20 animate-float">
                  <Icon icon="lucide:stars" size={100} />
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-[2.2rem] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-2 border-white/30 relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                  <div className="bg-white text-pink-500 w-24 h-24 rounded-[2rem] flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform duration-300 border-4 border-white/50">
                    <Icon
                      icon="lucide:ghost"
                      size={48}
                      className="animate-bounce"
                    />
                  </div>
                  <div className="text-white text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                      <h3 className="text-3xl md:text-4xl font-black drop-shadow-md">
                        {t.curhatTitle}
                      </h3>
                      <span className="bg-yellow-400 text-yellow-900 text-[10px] font-black px-2 py-0.5 rounded-md shadow-sm border border-yellow-200 rotate-[-5deg]">
                        {t.curhatSubtitle}
                      </span>
                    </div>
                    <p className="text-white font-bold text-sm md:text-lg leading-snug opacity-95 max-w-md">
                      {t.curhatDesc} <br />
                      <span className="text-white/80 text-xs font-medium">
                        {t.curhatSubdesc}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="bg-white text-purple-600 px-6 py-3 rounded-2xl font-black shadow-lg flex items-center gap-2 group-hover:bg-purple-50 transition-colors transform group-hover:translate-x-1 border-b-4 border-purple-200">
                  {t.curhatButton} <Icon icon="lucide:arrow-right" size={20} />
                </div>
              </div>
            </div>
          </div>

          {/* RUANG REFLEKSI & WIDGETS */}
          <div className="w-full max-w-5xl mb-12 fade-in grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT PANEL: Ruang Refleksi */}
            <div className="lg:col-span-2 bg-[#fffdf0] rounded-[2.5rem] border-2 border-yellow-100 p-6 md:p-8 flex flex-col sm:flex-row items-center gap-6 md:gap-8 shadow-sm relative overflow-hidden group">
              <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
                <div className="w-28 h-36 bg-purple-300 rounded-r-2xl rounded-l-md shadow-lg border-l-8 border-purple-400 relative flex items-center justify-center transform -rotate-6 group-hover:rotate-0 transition-transform duration-500 z-10">
                  <Icon
                    icon="lucide:heart"
                    size={40}
                    className="text-purple-500 fill-current drop-shadow-sm"
                  />
                </div>
                <Icon
                  icon="lucide:sparkles"
                  size={24}
                  className="absolute top-0 right-4 text-yellow-400 animate-pulse"
                />
              </div>
              <div className="flex-1 text-center sm:text-left z-20">
                <h3 className="text-2xl md:text-3xl font-black text-dark mb-2 flex items-center justify-center sm:justify-start gap-2">
                  {t.refleksiTitle} <Icon icon="lucide:sparkles" className="text-yellow-400" />
                </h3>
                <p className="text-slate-600 text-sm md:text-base font-medium mb-6">
                  {t.refleksiDesc}
                </p>
                <div className="flex justify-center sm:justify-start">
                  <button
                    onClick={() => navigate("ruang-refleksi")}
                    className="bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-black px-6 py-3 rounded-full flex items-center gap-2 shadow-sm transition-all transform hover:scale-105 border-b-4 border-yellow-600 hover:border-yellow-700"
                  >
                    {t.refleksiButton} <Icon icon="lucide:arrow-right" size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL: Mood Tracker */}
            <div className="lg:col-span-1 flex flex-col gap-6">
              <div className="bg-white rounded-[2rem] border-2 border-slate-100 p-6 shadow-sm flex flex-col justify-between flex-1 group hover:border-pink-200 transition-colors">
                <div>
                  <h4 className="font-black text-dark text-lg flex items-center gap-2 mb-1">
                    <Icon icon="twemoji:heart-decoration" size={20} /> {t.moodTitle}
                  </h4>
                  <p className="text-slate-500 text-[13px] md:text-sm font-medium mb-4">
                    {t.moodSubtitle}
                  </p>
                </div>
                <div className="flex justify-between items-center bg-slate-50 p-3 md:p-4 rounded-2xl border border-slate-100">
                  {["🤩", "😐", "😢", "😣", "😓"].map((emoji, i) => (
                    <button
                      key={i}
                      onClick={() =>
                        navigate("feature-locked", {
                          title: "Mood Tracker",
                          icon: "lucide:smile",
                        })
                      }
                      className="text-2xl md:text-3xl hover:scale-125 transition-transform origin-bottom drop-shadow-sm filter hover:grayscale-0 grayscale-[0.3]"
                      title="Pilih mood ini"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {filteredHelp.length > 0 && (
        <div className="w-full max-w-5xl bg-white/80 p-6 md:p-10 rounded-[3rem] border-4 border-white shadow-xl backdrop-blur-sm fade-in relative mt-10">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 px-6 py-2 rounded-full font-black text-sm uppercase tracking-wider shadow-game border-2 border-yellow-500 flex items-center gap-2">
            <Icon icon="lucide:help-circle" size={16} /> {t.helpCenter}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 justify-center max-w-2xl mx-auto mt-4">
            {filteredHelp.map((h) => (
              <Card
                key={h.id}
                color="white"
                onClick={() => navigate(h.route)}
                className="flex flex-row sm:flex-col items-center sm:text-center gap-4 py-6 group hover:bg-purple-50"
              >
                <div className="p-4 rounded-2xl bg-purple-100 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-sm border-2 border-purple-200">
                  <Icon icon={h.icon} size={28} />
                </div>
                <span className="font-bold text-slate-700 text-xl">
                  {h.title}
                </span>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
