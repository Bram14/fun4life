import React, { useState, useEffect, useRef } from "react";
import Icon from "./Icon";

export const GameGenerality = ({ navigate, lang = "id" }) => {
  const t = {
    id: {
      sectionTitle: "Materi Pembelajaran",
      mainTitle: "Generality (Luas Bidang)",
      desc: "Generality mengukur seberapa luas keyakinan dirimu. Apakah kamu cuma pede di satu pelajaran aja (jago kandang), atau bisa menyebarkan rasa pede itu ke pelajaran lain? Kemampuan ini membantumu jadi serba bisa!",
      chooseChallenge: "Pilih Tantangan Generality",
      subtitle: "Jago Banyak Medan",
      modeTitle: "Mode",
      changeMode: "Ganti Mode",
      repeated: "Kartu diulang",
      thinkTitle: "Pikir (Think)",
      thinkDesc: "Eksplorasi ide dan wawasan.",
      actTitle: "Lakukan (Act)",
      actDesc: "Uji kreativitas dan bakat.",
      otherQuestion: "Pertanyaan Lain",
      otherChallenge: "Tantangan Lain"
    },
    en: {
      sectionTitle: "Learning Material",
      mainTitle: "Generality (Luas Bidang)",
      desc: "Generality measures how broad your self-belief is. Are you only confident in one subject (home-ground advantage), or can you spread that confidence to other subjects? This ability helps you become versatile!",
      chooseChallenge: "Choose Generality Challenge",
      subtitle: "Master of Many Fields",
      modeTitle: "Mode",
      changeMode: "Change Mode",
      repeated: "Cards repeated",
      thinkTitle: "Think",
      thinkDesc: "Exploration of ideas and insights.",
      actTitle: "Act",
      actDesc: "Test of creativity and talent.",
      otherQuestion: "Another Question",
      otherChallenge: "Another Challenge"
    }
  }[lang];

  const GENERALITY_PROMPTS = {
    id: {
      think: [
        "Kalau tidak ada sekolah, kamu ingin belajar tentang apa setiap hari?",
        "Apa satu bakat unikmu yang teman sekelas belum banyak yang tahu?",
        "Kalau kamu jadi Kepala Sekolah, ekstrakurikuler apa yang wajib ada?",
        "Sebutkan satu content creator / Youtuber favoritmu. Apa sisi positif dia yang bisa kamu tiru di sekolah?",
        "Menurutmu, skill apa yang lebih penting di masa depan?",
        "Pernah nggak kamu memimpin sebuah tim (di game/olahraga)? Apa rasanya dan bagaimana caranya?",
        "Kalau kamu harus cari uang sendiri mulai besok, skill apa yang akan kamu jual?",
      ],
      act: [
        "Tulis nama lengkapmu menggunakan tangan kiri (atau tangan non-dominan).",
        "Promosikan benda di mejamu (pulpen/penghapus) layaknya Salesman profesional selama 1 menit.",
        "Coba jelaskan hobi kamu ke teman yang tidak mengerti hobi itu, sampai dia paham.",
        "Sebutkan 5 kegunaan pensil selain untuk menulis (Uji kreativitas).",
        "Tebak cita-cita teman di sebelah kirimu, tanyakan apakah tebakanmu benar.",
        "Ajarkan satu trik lifehack atau tips ngerjain tugas cepat ke temanmu yang mereka gatau.",
        "Akting menjadi guru galak selama 30 detik. (Eksplorasi peran).",
      ],
    },
    en: {
      think: [
        "If there was no school, what would you want to learn about every day?",
        "What is one unique talent of yours that not many classmates know about?",
        "If you became the Principal, what extracurricular activity must be mandatory?",
        "Name one of your favorite content creators / Youtubers. What positive side of them can you copy at school?",
        "In your opinion, what skill is more important in the future?",
        "Have you ever led a team (in games/sports)? What did it feel like and how did you do it?",
        "If you had to earn money yourself starting tomorrow, what skill would you sell?",
      ],
      act: [
        "Write your full name using your left hand (or non-dominant hand).",
        "Promote an item on your desk (pen/eraser) like a professional salesman for 1 minute.",
        "Try to explain your hobby to a friend who doesn't understand it, until they get it.",
        "Name 5 uses of a pencil other than writing (Test of creativity).",
        "Guess the dream job of the friend on your left, ask if your guess is correct.",
        "Teach a lifehack trick or tip for doing assignments quickly to your friend that they don't know.",
        "Act like a fierce teacher for 30 seconds. (Role exploration).",
      ],
    }
  }[lang];

  const [mode, setMode] = useState(null);
  const [card, setCard] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [availableIndices, setAvailableIndices] = useState({
    think: [...Array(7).keys()],
    act: [...Array(7).keys()],
  });
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const generate = (m) => {
    if (animating) return;
    setAnimating(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      let current = [...availableIndices[m]];
      if (current.length === 0)
        current = [...Array(GENERALITY_PROMPTS[m].length).keys()];

      const rand = Math.floor(Math.random() * current.length);
      const idx = current[rand];

      setAvailableIndices((prev) => ({
        ...prev,
        [m]: current.filter((i) => i !== idx),
      }));

      setCard(GENERALITY_PROMPTS[m][idx]);
      setAnimating(false);
      timeoutRef.current = null;
    }, 300);
  };

  const play = (m) => {
    setMode(m);
    generate(m);
  };

  if (!mode) {
    return (
      <div className="max-w-4xl mx-auto text-center pt-8 fade-in px-4">
        <div className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-sm border-2 border-blue-100 mb-10 flex flex-col md:flex-row gap-6 items-center text-left relative overflow-hidden group hover:border-blue-300 transition-colors">
          <Icon
            icon="lucide:globe"
            size={150}
            className="absolute -right-10 -bottom-10 opacity-5 rotate-12 text-blue-500 pointer-events-none group-hover:rotate-0 transition-transform duration-500"
          />
          <div className="w-20 h-20 md:w-24 md:h-24 bg-blue-100 text-blue-600 rounded-[2rem] flex items-center justify-center shrink-0 border-4 border-white shadow-game z-10 group-hover:scale-110 transition-transform">
            <Icon icon="lucide:globe" size={40} />
          </div>
          <div className="z-10 flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-100 text-blue-700 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-blue-200 shadow-sm">
                {t.sectionTitle}
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-blue-900 mb-3">
              {t.mainTitle}
            </h2>
            <p className="text-slate-600 font-medium leading-relaxed text-sm md:text-base">
              {t.desc}
            </p>
          </div>
        </div>

        <div className="text-center mb-10 md:mb-14 bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-[2.5rem] border-4 border-white shadow-lg max-w-3xl mx-auto">
          <div className="bg-blue-100 text-blue-600 w-20 h-20 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-game">
            <Icon icon="lucide:globe" size={40} />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-dark mb-4">
            {t.chooseChallenge}
          </h2>
          <p className="text-slate-600 font-bold text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => play("think")}
            className="game-card bg-emerald-50 border-2 border-emerald-200 border-b-emerald-400 active:border-b-0 hover:bg-emerald-100 rounded-3xl p-8 text-left transition-all relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 text-emerald-600 group-hover:scale-110 transition-transform">
              <Icon icon="lucide:lightbulb" size={100} />
            </div>
            <div className="bg-emerald-500 text-white w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-emerald-200 border-2 border-white relative z-10">
              <Icon icon="lucide:lightbulb" size={40} />
            </div>
            <h3 className="text-3xl font-black text-emerald-900 mb-2 relative z-10">
              {t.thinkTitle}
            </h3>
            <p className="text-emerald-700 text-lg font-medium relative z-10">
              {t.thinkDesc}
            </p>
          </button>
          <button
            onClick={() => play("act")}
            className="game-card bg-amber-50 border-2 border-amber-200 border-b-amber-400 active:border-b-0 hover:bg-amber-100 rounded-3xl p-8 text-left transition-all relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 text-amber-600 group-hover:scale-110 transition-transform">
              <Icon icon="lucide:palette" size={100} />
            </div>
            <div className="bg-amber-500 text-white w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-amber-200 border-2 border-white relative z-10">
              <Icon icon="lucide:palette" size={40} />
            </div>
            <h3 className="text-3xl font-black text-amber-900 mb-2 relative z-10">
              {t.actTitle}
            </h3>
            <p className="text-amber-700 text-lg font-medium relative z-10">
              {t.actDesc}
            </p>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto pt-4 fade-in px-4">
      <div className="flex flex-col items-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-dark flex items-center gap-2 mb-2 justify-center">
          {t.modeTitle}:{" "}
          <span
            className={`px-4 py-1.5 rounded-full text-xl uppercase font-black tracking-wide ${mode === "think" ? "bg-emerald-100 text-emerald-700 border border-emerald-200" : "bg-amber-100 text-amber-700 border border-amber-200"}`}
          >
            {mode === "think" ? t.thinkTitle : t.actTitle}
          </span>
        </h2>
        <button
          onClick={() => setMode(null)}
          className="text-base font-bold text-slate-400 hover:text-primary transition-colors"
        >
          {t.changeMode}
        </button>
      </div>

      <div
        className={`relative overflow-hidden rounded-[2.5rem] p-10 min-h-[350px] flex flex-col items-center justify-center text-center shadow-xl border-4 border-white transition-all duration-500 ${mode === "think" ? "bg-emerald-600" : "bg-amber-500"}`}
      >
        <div className="absolute top-0 right-0 p-8 opacity-10 text-white pointer-events-none">
          <Icon icon="lucide:quote" size={150} />
        </div>
        <div
          className={`transition-all duration-500 transform ${animating ? "opacity-0 translate-y-10 scale-90" : "opacity-100 translate-y-0 scale-100"}`}
        >
          <p className="text-3xl md:text-4xl font-black text-white leading-relaxed relative z-10 drop-shadow-md">
            "{card}"
          </p>
        </div>
        {availableIndices[mode].length === 0 && (
          <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-white text-sm font-bold backdrop-blur-sm border border-white/30">
            {t.repeated}
          </div>
        )}
      </div>

      <div className="flex justify-center mt-10">
        <button
          onClick={() => generate(mode)}
          className={`game-card px-10 py-4 rounded-2xl font-black text-white shadow-lg flex items-center gap-3 transform active:scale-95 transition-all border-b-4 ${mode === "think" ? "bg-emerald-600 border-b-emerald-800 hover:bg-emerald-700" : "bg-amber-500 border-b-amber-800 hover:bg-amber-600"}`}
        >
          <Icon icon="lucide:shuffle" size={24} />{" "}
          {mode === "think" ? t.otherQuestion : t.otherChallenge}
        </button>
      </div>
    </div>
  );
};

export default GameGenerality;
