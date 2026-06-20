import React from "react";
import Icon from "./Icon";

export const CurhatAnonym = ({ navigate, lang = "id" }) => {
  const t = {
    id: {
      back: "Kembali",
      title: "Ruang Rahasia",
      description: "Kamu akan diarahkan ke form rahasia. Jangan khawatir, identitasmu tidak akan kami kumpulkan. Bebaskan pikiranmu!",
      button: "Buka Form Curhat"
    },
    en: {
      back: "Back",
      title: "Secret Room",
      description: "You will be redirected to a secret form. Don't worry, your identity will not be collected. Free your mind!",
      button: "Open Venting Form"
    }
  }[lang];

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] py-10 px-4 text-center fade-in">
      <div className="w-full max-w-lg mb-6 text-left">
        <button
          onClick={() => navigate("efikasi-diri")}
          className="game-card flex items-center gap-2 text-slate-600 hover:text-white hover:bg-primary bg-white px-5 py-2.5 rounded-full border-b-4 border-slate-200 hover:border-b-primaryHover font-bold transition-all text-lg"
        >
          <Icon icon="lucide:arrow-left" size={24} /> {t.back}
        </button>
      </div>
      <div className="bg-gradient-to-br from-pink-400 to-purple-500 p-8 md:p-12 rounded-[2.5rem] shadow-xl border-4 border-white max-w-xl w-full relative overflow-hidden text-white">
        <Icon
          icon="lucide:ghost"
          size={120}
          className="absolute -right-10 -bottom-10 opacity-20 rotate-12"
        />
        <div className="bg-white/20 w-24 h-24 mx-auto rounded-3xl flex items-center justify-center mb-6 shadow-game border-2 border-white/50 backdrop-blur-sm">
          <Icon
            icon="lucide:message-circle-heart"
            size={56}
            className="text-white"
          />
        </div>
        <h3 className="text-3xl md:text-4xl font-black mb-4 drop-shadow-md">
          {t.title}
        </h3>
        <p className="text-white/90 leading-relaxed mb-8 font-medium text-lg">
          {t.description}
        </p>
        <button
          onClick={() =>
            window.open(
              "https://docs.google.com/forms/d/e/1FAIpQLSeCi53GQvR1iKY7n70WpvhB9i4ekyGFA_aaYilMQK7dsFYKMQ/viewform?usp=header",
              "_blank"
            )
          }
          className="game-card w-full bg-white text-purple-600 hover:bg-purple-50 py-4 rounded-2xl font-black shadow-lg flex items-center justify-center gap-2 text-xl border-b-4 border-purple-200"
        >
          {t.button} <Icon icon="lucide:external-link" size={24} />
        </button>
      </div>
    </div>
  );
};

export default CurhatAnonym;
