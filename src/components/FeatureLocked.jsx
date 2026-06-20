import React from "react";
import Icon from "./Icon";

export const FeatureLocked = ({ feature, navigate, lang = "id" }) => {
  const t = {
    id: {
      back: "Kembali",
      underConstruction: "Sedang Dibangun 🚧",
      defaultTitle: "Fitur Baru",
      desc: "Mohon maaf, level ini sedang dalam proses konstruksi. Yuk main ke zona Efikasi Diri dulu!",
      btn: "Ke Zona Efikasi Diri"
    },
    en: {
      back: "Back",
      underConstruction: "Under Construction 🚧",
      defaultTitle: "New Feature",
      desc: "Sorry, this level is currently under construction. Let's play in the Self-Efficacy zone first!",
      btn: "To Self-Efficacy Zone"
    }
  }[lang];

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] py-10 px-4 text-center">
      <div className="w-full max-w-lg mb-6 text-left">
        <button
          onClick={() => navigate("back")}
          className="game-card flex items-center gap-2 text-slate-600 hover:text-white hover:bg-primary bg-white px-5 py-2.5 rounded-full border-b-4 border-slate-200 hover:border-b-primaryHover font-bold transition-all text-lg"
        >
          <Icon icon="lucide:arrow-left" size={24} /> {t.back}
        </button>
      </div>
      <h2 className="text-4xl md:text-5xl font-black text-primary mb-8 drop-shadow-sm">
        {t.underConstruction}
      </h2>
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border-4 border-white max-w-lg w-full relative overflow-hidden">
        <div className="w-24 h-24 mx-auto rounded-3xl flex items-center justify-center mb-6 shadow-game text-white bg-yellow-400 animate-pulse-slow border-b-4 border-yellow-500">
          <Icon icon={feature?.icon || "lucide:cone"} size={64} />
        </div>
        <h3 className="text-3xl font-bold text-dark mb-4">
          {feature?.title || t.defaultTitle}
        </h3>
        <p className="text-slate-500 leading-relaxed mb-8 font-medium text-xl">
          {t.desc}
        </p>
        <button
          onClick={() => navigate("efikasi-diri")}
          className="game-card w-full bg-primary hover:bg-primaryHover text-white py-4 rounded-2xl font-bold border-b-purple-800 border-b-4 flex items-center justify-center gap-2 text-xl"
        >
          {t.btn} <Icon icon="lucide:arrow-right" size={24} />
        </button>
      </div>
    </div>
  );
};

export default FeatureLocked;
