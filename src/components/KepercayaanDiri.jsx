import React, { useState } from "react";
import Icon from "./Icon";

export const KepercayaanDiri = ({ navigate, lang = "id" }) => {
  const t = {
    id: {
      welcome: "Hai, Siswa!",
      subtitle1: "Yuk, selesaikan setiap level ",
      subtitle2: " dan jadi ",
      subtitleHighlight: "versi terbaik dirimu!",
      materiTitle: "Materi",
      materiDesc: "Pahami konsep self-efficacy dengan materi interaktif.",
      materiBtn: "Lihat Materi",
      videoTitle: "Video Inspiratif",
      videoSub: "Tonton kisah nyata inspiratif langsung tanpa kendala error!",
      videoPlay: "Putar di YouTube",
      videoWatch: "Klik di sini untuk langsung menonton dengan lancar 🎬",
      videoTooltip: "Klik untuk putar di YouTube",
      descStrength: "Kekuatan keyakinan",
      descGenerality: "Penerapan keyakinan",
      descMagnitude: "Berani menghadapi",
      descFinish: "Selamat!",
      v1: "Cara Menjadi Jurnalis ala Najwa Shihab",
      v2: "Berani Memulai",
      v3: "Bangkit dari Kegagalan",
      v4: "Terus Melangkah",
    },
    en: {
      welcome: "Hi, Student!",
      subtitle1: "Come on, complete every level ",
      subtitle2: " and become ",
      subtitleHighlight: "the best version of yourself!",
      materiTitle: "Material",
      materiDesc: "Understand the concept of self-efficacy with interactive materials.",
      materiBtn: "View Material",
      videoTitle: "Inspirational Video",
      videoSub: "Watch real inspirational stories directly without any error!",
      videoPlay: "Play on YouTube",
      videoWatch: "Click here to watch smoothly 🎬",
      videoTooltip: "Click to play on YouTube",
      descStrength: "Belief strength",
      descGenerality: "Belief generality",
      descMagnitude: "Dare to face",
      descFinish: "Congratulations!",
      v1: "How to Become a Journalist ala Najwa Shihab",
      v2: "Dare to Start",
      v3: "Rise from Failure",
      v4: "Keep Moving Forward",
    }
  }[lang];

  const videos = [
    {
      id: "BkaEcGZgIAg",
      title: t.v1,
      duration: "07:12",
      thumbnail: "https://img.youtube.com/vi/BkaEcGZgIAg/hqdefault.jpg",
    },
    {
      id: "qRi9drHS09A",
      title: t.v2,
      duration: "05:12",
      thumbnail: "https://img.youtube.com/vi/qRi9drHS09A/hqdefault.jpg",
    },
    {
      id: "R81TpCMdAws",
      title: t.v3,
      duration: "04:48",
      thumbnail: "https://img.youtube.com/vi/R81TpCMdAws/hqdefault.jpg",
    },
    {
      id: "pzP33yqnr70",
      title: t.v4,
      duration: "06:03",
      thumbnail: "https://img.youtube.com/vi/pzP33yqnr70/hqdefault.jpg",
    },
  ];

  const [activeVideo, setActiveVideo] = useState(videos[0]);

  const mapNodes = [
    {
      id: 1,
      title: "Strength",
      desc: t.descStrength,
      icon: "lucide:zap",
      route: "game-strength",
      yOffset: "translate-y-[20px]",
      badge: "bg-pink-500",
      cardBorder:
        "border-pink-200 border-b-pink-300 hover:border-pink-400 hover:border-b-pink-500",
      iconBg: "text-pink-500 bg-pink-100",
    },
    {
      id: 2,
      title: "Generality",
      desc: t.descGenerality,
      icon: "lucide:globe",
      route: "game-generality",
      yOffset: "translate-y-[-20px]",
      badge: "bg-blue-500",
      cardBorder:
        "border-blue-200 border-b-blue-300 hover:border-blue-400 hover:border-b-blue-500",
      iconBg: "text-blue-500 bg-blue-100",
    },
    {
      id: 3,
      title: "Magnitude",
      desc: t.descMagnitude,
      icon: "lucide:bar-chart-3",
      route: "game-magnitude",
      yOffset: "translate-y-[20px]",
      badge: "bg-green-500",
      cardBorder:
        "border-green-200 border-b-green-300 hover:border-green-400 hover:border-b-green-500",
      iconBg: "text-green-500 bg-green-100",
    },
    {
      id: 4,
      title: "Finish",
      desc: t.descFinish,
      icon: "lucide:trophy",
      route: "finish-reward",
      yOffset: "translate-y-[-20px]",
      badge: "bg-amber-400",
      cardBorder:
        "border-amber-200 border-b-amber-300 hover:border-amber-400 hover:border-b-amber-500",
      iconBg: "text-amber-500 bg-amber-100",
    },
  ];

  const bottomCards = [
    {
      title: t.materiTitle,
      desc: t.materiDesc,
      button: t.materiBtn,
      route: "materi-pd",
      icon: "lucide:book-open",
      bg: "bg-purple-50",
      border: "border-purple-200",
      btn: "bg-purple-500 border-b-purple-700 hover:bg-purple-600",
      iconColor: "text-purple-500",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 fade-in pb-10">
      <div className="bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-[2.5rem] border-4 border-white shadow-lg max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-black text-dark flex items-center gap-3 mb-2">
          {t.welcome}{" "}
          <span className="animate-wave-3d inline-block">
            <Icon
              icon="fluent-emoji:waving-hand"
              size={48}
              className="drop-shadow-sm align-middle -mt-2"
            />
          </span>
        </h2>
        <p className="text-slate-600 font-bold text-lg md:text-xl leading-relaxed">
          {t.subtitle1} <br className="hidden md:block" /> {t.subtitle2}{" "}
          <span className="text-primary underline decoration-wavy decoration-primary">
            {t.subtitleHighlight}
          </span>
        </p>
      </div>

      <div className="w-full bg-[#fdfbf7] border-2 border-slate-100 rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-12 overflow-hidden relative shadow-sm">
        <Icon
          icon="lucide:star"
          size={32}
          className="absolute top-10 left-1/4 text-yellow-300 animate-pulse"
        />
        <div className="w-full overflow-x-auto custom-scrollbar pb-12 pt-8">
          <div className="min-w-[1000px] h-[350px] relative flex justify-between items-center px-[80px]">
            <svg
              className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[200px] pointer-events-none z-0"
              preserveAspectRatio="none"
              viewBox="0 0 1000 200"
            >
              <defs>
                <linearGradient
                  id="mapLineGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#fbcfe8" />
                  <stop offset="33%" stopColor="#bfdbfe" />
                  <stop offset="66%" stopColor="#bbf7d0" />
                  <stop offset="100%" stopColor="#fef08a" />
                </linearGradient>
              </defs>
              <path
                d="M 0 150 C 200 250, 300 50, 500 150 C 700 250, 800 50, 1000 150"
                fill="none"
                stroke="url(#mapLineGrad)"
                strokeWidth="44"
                strokeLinecap="round"
              />
              <path
                d="M 0 150 C 200 250, 300 50, 500 150 C 700 250, 800 50, 1000 150"
                fill="none"
                stroke="#ffffff"
                strokeWidth="6"
                strokeDasharray="15 15"
                strokeLinecap="round"
                opacity="0.8"
              />
            </svg>
            {mapNodes.map((node) => (
              <div
                key={node.id}
                onClick={() => navigate(node.route)}
                className={`relative flex flex-col items-center w-[160px] z-20 cursor-pointer group ${node.yOffset}`}
              >
                <div
                  className={`w-14 h-14 rounded-full ${node.badge} text-white font-black text-2xl flex items-center justify-center border-4 border-white shadow-md relative z-30 -mb-7 group-hover:scale-110 transition-transform duration-300`}
                >
                  0{node.id}
                </div>
                <div
                  className={`w-full bg-white rounded-t-full rounded-b-[2.5rem] pt-12 pb-8 px-4 flex flex-col items-center text-center shadow-lg border-2 ${node.cardBorder} border-b-[8px] relative z-20 transition-all duration-300 group-hover:-translate-y-2`}
                >
                  <div
                    className={`w-16 h-16 rounded-full ${node.iconBg} flex items-center justify-center mb-3 shadow-inner group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon icon={node.icon} size={32} />
                  </div>
                  <h4 className="font-black text-slate-800 text-lg mb-1">
                    {node.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 font-bold leading-tight px-1">
                    {node.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-2 md:px-0 max-w-6xl mx-auto items-stretch">
        <div className="lg:col-span-4 flex flex-col h-full">
          {bottomCards.map((card, idx) => (
            <div
              key={idx}
              className={`p-6 md:p-8 rounded-[2.5rem] border-2 shadow-sm flex flex-col h-full justify-between ${card.bg} ${card.border} hover:shadow-lg transition-all group`}
            >
              <div>
                <div className="mb-6">
                  <div
                    className={`w-16 h-16 rounded-[1.2rem] flex items-center justify-center shadow-sm bg-white ${card.iconColor} transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 border-2 border-white/50`}
                  >
                    <Icon icon={card.icon} size={36} />
                  </div>
                </div>
                <h4 className="text-xl md:text-2xl font-black text-slate-800 mb-3">
                  {card.title}
                </h4>
                <p className="text-sm md:text-base font-medium text-slate-600 mb-8">
                  {card.desc}
                </p>
              </div>
              <button
                onClick={() => navigate(card.route)}
                className={`w-full py-4 rounded-2xl font-black text-sm md:text-base text-white flex items-center justify-center gap-2 transition-transform transform hover:scale-[1.02] shadow-md border-b-[6px] active:border-b-0 active:translate-y-1 ${card.btn}`}
              >
                {card.button} <Icon icon="lucide:arrow-right" size={18} />
              </button>
            </div>
          ))}
        </div>

        <div className="lg:col-span-8 bg-white border-2 border-slate-100 rounded-[2.5rem] p-6 md:p-8 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-100 text-blue-600 p-2.5 rounded-xl border border-blue-200">
                <Icon icon="lucide:clapperboard" size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-800">
                  {t.videoTitle}
                </h3>
                <p className="text-sm text-slate-400 font-medium">
                  {t.videoSub}
                </p>
              </div>
            </div>

            <div
              onClick={() =>
                window.open(
                  `https://www.youtube.com/watch?v=${activeVideo.id}`,
                  "_blank"
                )
              }
              className="w-full rounded-2xl overflow-hidden shadow-md aspect-video relative border-2 border-slate-100 cursor-pointer group/player bg-black"
              title={t.videoTooltip}
            >
              <img
                src={activeVideo.thumbnail}
                alt={activeVideo.title}
                className="w-full h-full object-cover group-hover/player:scale-105 transition-transform duration-500 opacity-90"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40 flex flex-col justify-between p-6">
                <div className="self-end bg-red-600 text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                  <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                  {t.videoPlay}
                </div>

                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white/90 text-red-600 rounded-full flex items-center justify-center shadow-2xl transform group-hover/player:scale-110 transition-transform duration-300 backdrop-blur-sm">
                    <Icon
                      icon="lucide:play"
                      size={36}
                      className="ml-1.5"
                    />
                  </div>
                </div>

                <div className="text-left">
                  <h4 className="text-white text-lg md:text-2xl font-black drop-shadow-md leading-tight line-clamp-2">
                    {activeVideo.title}
                  </h4>
                  <p className="text-white/80 text-xs md:text-sm font-medium mt-1">
                    {t.videoWatch}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            {videos.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setActiveVideo(vid)}
                className={`rounded-2xl p-2 border transition-all cursor-pointer group bg-slate-50 ${activeVideo.id === vid.id ? "border-blue-500 shadow-sm bg-blue-50/40" : "border-slate-100 hover:border-blue-300"}`}
              >
                <div className="relative rounded-xl overflow-hidden aspect-video bg-slate-200 mb-2">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {activeVideo.id !== vid.id && (
                    <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                      <div className="w-8 h-8 bg-white/95 rounded-full flex items-center justify-center text-blue-600 shadow">
                        <Icon
                          icon="lucide:play"
                          size={14}
                          className="ml-0.5"
                        />
                      </div>
                    </div>
                  )}
                </div>
                <h5
                  className={`text-xs font-black line-clamp-2 leading-tight ${activeVideo.id === vid.id ? "text-blue-700" : "text-slate-700"}`}
                >
                  {vid.title}
                </h5>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KepercayaanDiri;
