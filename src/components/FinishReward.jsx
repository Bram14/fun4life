import React from "react";
import Icon from "./Icon";

export const FinishReward = ({ navigate, lang = "id" }) => {
  const t = {
    id: {
      congrats: "Selamat! Kamu Hebat!",
      quote: "“Semoga setelah pembelajaran ini, kita semakin percaya bahwa kemampuan bukan tentang siapa yang paling hebat, tapi siapa yang mau terus mencoba, bertahan, dan percaya pada dirinya sendiri. Karena self-efficacy adalah kompas kecil dalam diri yang membuat langkah terasa lebih berani.” ✨",
      button: "Kembali ke Beranda"
    },
    en: {
      congrats: "Congratulations! You're Awesome!",
      quote: "“Hopefully after this learning, we will believe more that capability is not about who is the greatest, but who is willing to keep trying, persist, and believe in themselves. Because self-efficacy is a small compass inside that makes our steps feel bolder.” ✨",
      button: "Back to Home"
    }
  }[lang];

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-10 px-4 text-center fade-in">
      <div className="bg-white p-8 md:p-14 rounded-[3rem] shadow-2xl border-4 border-yellow-200 max-w-3xl w-full relative overflow-hidden">
        {/* Background Decorations */}
        <Icon
          icon="twemoji:confetti-ball"
          size={80}
          className="absolute -top-4 -left-4 opacity-50 rotate-12"
        />
        <Icon
          icon="lucide:sparkles"
          size={60}
          className="absolute top-10 right-10 text-yellow-300 animate-pulse"
        />
        <Icon
          icon="lucide:star"
          size={40}
          className="absolute bottom-10 left-10 text-orange-300 animate-bounce"
        />

        {/* Trophy Animation */}
        <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-8">
          <div className="absolute inset-0 bg-yellow-200 rounded-full animate-ping opacity-50"></div>
          <div className="relative bg-gradient-to-tr from-yellow-300 to-yellow-500 w-full h-full rounded-full flex items-center justify-center shadow-game border-4 border-white">
            <Icon
              icon="twemoji:trophy"
              size={80}
              className="drop-shadow-lg animate-bounce"
            />
          </div>
        </div>

        <h2 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500 mb-6 drop-shadow-sm pb-2">
          {t.congrats}
        </h2>

        {/* Inspirational Message */}
        <div className="bg-orange-50/80 p-6 md:p-8 rounded-[2rem] border-2 border-orange-200 relative mt-4">
          <Icon
            icon="lucide:quote"
            size={60}
            className="absolute -top-6 -left-2 text-orange-200 opacity-60"
          />
          <p className="text-slate-700 font-bold text-base md:text-lg md:text-xl leading-relaxed italic relative z-10 text-justify md:text-center">
            {t.quote}
          </p>
        </div>

        <button
          onClick={() => navigate("home")}
          className="game-card mt-10 bg-primary hover:bg-primaryHover text-white px-8 py-4 rounded-full font-black text-lg shadow-lg flex items-center justify-center gap-2 mx-auto border-b-4 border-purple-800"
        >
          {t.button} <Icon icon="lucide:home" size={24} />
        </button>
      </div>
    </div>
  );
};

export default FinishReward;
