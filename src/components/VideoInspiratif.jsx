import React from "react";
import Icon from "./Icon";

export const VideoInspiratif = ({ navigate, lang = "id" }) => {
  const t = {
    id: {
      title: "Video Inspiratif",
      subtitle: "Tonton dan ambil inspirasi dari kisah nyata langsung di YouTube!",
      tooltip: "Klik untuk putar langsung di YouTube",
      v1: "Cara Menjadi Jurnalis ala Najwa Shihab",
      v2: "Berani Memulai",
      v3: "Bangkit dari Kegagalan",
      v4: "Terus Melangkah",
    },
    en: {
      title: "Inspirational Videos",
      subtitle: "Watch and take inspiration from real-life stories directly on YouTube!",
      tooltip: "Click to play directly on YouTube",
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

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 fade-in">
      <div className="text-center mb-10 md:mb-14 bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-[2.5rem] border-4 border-white shadow-lg max-w-3xl mx-auto">
        <div className="bg-blue-100 text-blue-600 w-20 h-20 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-game">
          <Icon icon="lucide:clapperboard" size={40} />
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-dark mb-4">
          {t.title}
        </h2>
        <p className="text-slate-600 font-bold text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {videos.map((vid) => (
          <div
            key={vid.id}
            onClick={() =>
              window.open(
                `https://www.youtube.com/watch?v=${vid.id}`,
                "_blank"
              )
            }
            className="bg-white rounded-[2rem] p-4 border-2 border-slate-100 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all group cursor-pointer"
            title={t.tooltip}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-200 mb-4">
              <img
                src={vid.thumbnail}
                alt={vid.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center text-blue-600 shadow-xl transform group-hover:scale-110 transition-transform backdrop-blur-sm">
                  <Icon icon="lucide:play" size={28} className="ml-1" />
                </div>
              </div>
            </div>
            <div className="px-2 pb-2">
              <h4 className="font-black text-slate-800 text-lg md:text-xl line-clamp-1">
                {vid.title}
              </h4>
              <div className="flex items-center gap-2 mt-2">
                <span className="bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-lg border border-blue-100">
                  <Icon
                    icon="lucide:clock"
                    size={14}
                    className="inline-block mr-1 -mt-0.5"
                  />
                  {vid.duration}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoInspiratif;
