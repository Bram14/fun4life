import React from "react";
import Icon from "./Icon";

export const BidangPribadi = ({ navigate, lang = "id" }) => {
  const t = {
    id: {
      title: "Bidang Pribadi",
      subtitle: "Jelajahi berbagai aspek pengembangan jati diri dan emosionalmu untuk menjadi pribadi yang lebih baik.",
      selectTopic: "Pilih Topik Pembelajaran",
      available: "Tersedia",
      soon: "Segera",
      topics: {
        "Pemahaman Diri": "Pemahaman Diri",
        "Efikasi Diri": "Efikasi Diri",
        "Regulasi Emosi": "Regulasi Emosi",
        "Kemandirian": "Kemandirian",
        "Pengembangan Diri": "Pengembangan Diri",
        "Penyesuaian Diri": "Penyesuaian Diri",
        "Harga Diri": "Harga Diri",
        "Kontrol Diri": "Kontrol Diri",
      }
    },
    en: {
      title: "Personal Area",
      subtitle: "Explore various aspects of your self-development and emotional growth to become a better individual.",
      selectTopic: "Choose Learning Topic",
      available: "Available",
      soon: "Coming Soon",
      topics: {
        "Pemahaman Diri": "Self-Understanding",
        "Efikasi Diri": "Self-Efficacy",
        "Regulasi Emosi": "Emotional Regulation",
        "Kemandirian": "Independence",
        "Pengembangan Diri": "Self-Development",
        "Penyesuaian Diri": "Self-Adjustment",
        "Harga Diri": "Self-Esteem",
        "Kontrol Diri": "Self-Control",
      }
    }
  }[lang];

  const menus = [
    { title: "Pemahaman Diri", icon: "lucide:brain", status: "soon" },
    {
      title: "Efikasi Diri",
      icon: "lucide:shield-check",
      status: "ready",
      route: "efikasi-diri",
    },
    {
      title: "Regulasi Emosi",
      icon: "lucide:heart-handshake",
      status: "soon",
    },
    { title: "Kemandirian", icon: "lucide:user-check", status: "soon" },
    { title: "Pengembangan Diri", icon: "lucide:sprout", status: "soon" },
    { title: "Penyesuaian Diri", icon: "lucide:users", status: "soon" },
    { title: "Harga Diri", icon: "lucide:star", status: "soon" },
    { title: "Kontrol Diri", icon: "lucide:target", status: "soon" },
  ];

  return (
    <div className="space-y-8 md:space-y-12 fade-in max-w-5xl mx-auto">
      <div className="text-center bg-white/60 p-8 md:p-12 rounded-[3rem] border-4 border-white shadow-lg backdrop-blur-sm">
        <h2 className="text-4xl md:text-6xl font-black text-primary mb-3">
          {t.title}
        </h2>
        <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto font-medium">
          {t.subtitle}
        </p>
      </div>
      <div>
        <h3 className="text-center font-bold text-2xl md:text-3xl text-slate-700 mb-8 uppercase tracking-wider">
          {t.selectTopic}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {menus.map((item, idx) => (
            <div
              key={idx}
              onClick={() =>
                item.status === "ready"
                  ? navigate(item.route)
                  : navigate("feature-locked", { ...item, title: t.topics[item.title] || item.title })
              }
              className={`game-card flex flex-col items-center justify-center text-center gap-3 md:gap-4 py-6 md:py-8 rounded-3xl border-2 transition-all duration-200 cursor-pointer ${item.status === "ready" ? "bg-white border-purple-200 border-b-purple-300 shadow-sm hover:border-primary hover:border-b-primaryHover" : "bg-slate-50 border-slate-200 border-b-slate-300 opacity-80"}`}
            >
              <div
                className={`p-4 rounded-2xl flex items-center justify-center transition-colors ${item.status === "ready" ? "bg-primary text-white shadow-game border-2 border-white" : "bg-slate-200 text-slate-400"}`}
              >
                <Icon icon={item.icon} size={40} />
              </div>
              <div className="px-2">
                <h4
                  className={`font-bold text-sm md:text-lg leading-tight ${item.status === "ready" ? "text-dark" : "text-slate-500"}`}
                >
                  {t.topics[item.title] || item.title}
                </h4>
                {item.status === "ready" ? (
                  <span className="text-xs uppercase font-bold px-2 py-1 rounded-md mt-2 inline-block bg-green-100 text-green-700 border border-green-200">
                    {t.available}
                  </span>
                ) : (
                  <span className="text-xs uppercase font-bold px-2 py-1 rounded-md mt-2 inline-block bg-slate-200 text-slate-500">
                    {t.soon}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BidangPribadi;
