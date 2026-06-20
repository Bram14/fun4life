import React, { useState, useEffect, useRef } from "react";
import Icon from "./Icon";

export const GameStrength = ({ navigate, lang = "id" }) => {
  const t = {
    id: {
      sectionTitle: "Materi Pembelajaran",
      mainTitle: "Strength (Kekuatan Keyakinan)",
      desc: "Strength adalah tentang ketahanan mentalmu. Saat mendapat nilai jelek atau dikritik, apakah kamu langsung menyerah atau bangkit lagi? Keyakinan yang kuat (Strength tinggi) akan membantumu bertahan dan sukses!",
      chooseChallenge: "Pilih Tantangan Strength",
      subtitle: "Mental Baja",
      modeTitle: "Mode",
      changeMode: "Ganti Mode",
      repeated: "Kartu diulang",
      thinkTitle: "Pikir (Think)",
      thinkDesc: "Refleksi tentang kekuatan emosi.",
      actTitle: "Lakukan (Act)",
      actDesc: "Tantangan mental juara.",
      otherQuestion: "Pertanyaan Lain",
      otherChallenge: "Tantangan Lain"
    },
    en: {
      sectionTitle: "Learning Material",
      mainTitle: "Strength (Belief Strength)",
      desc: "Strength is about your mental resilience. When you get bad grades or are criticized, do you give up immediately or rise again? A strong belief (high Strength) will help you survive and succeed!",
      chooseChallenge: "Choose Strength Challenge",
      subtitle: "Steel Mental",
      modeTitle: "Mode",
      changeMode: "Change Mode",
      repeated: "Cards repeated",
      thinkTitle: "Think",
      thinkDesc: "Reflect on emotional strength.",
      actTitle: "Act",
      actDesc: "Champion's mental challenge.",
      otherQuestion: "Another Question",
      otherChallenge: "Another Challenge"
    }
  }[lang];

  const STRENGTH_PROMPTS = {
    id: {
      think: [
        'Ceritakan kejadian "gagal" paling memalukan di sekolah, yang sekarang bisa kamu tertawakan.',
        "Kalau kamu dikritik guru di depan kelas, apa yang kamu rasakan? (Marah, malu, atau tertantang?)",
        'Apa "lagu kebangsaan" atau playlist yang kamu dengar saat lagi sedih biar semangat lagi?',
        "Pernah nggak kamu merasa ingin berhenti sekolah? Apa yang bikin kamu tetap bertahan sampai hari ini?",
        "Seberapa besar pengaruh mood kamu terhadap semangat belajarmu? (Skala 1-10).",
        "Kapan terakhir kali kamu menangis atau marah karena urusan sekolah?",
        "Kalau kamu punya kesempatan bicara 1 menit dengan dirimu di masa lalu yang sedang sedih, kamu mau bilang apa?",
      ],
      act: [
        "Pasang wajah paling konyol/jelek ke arah teman-temanmu selama 10 detik. (suruh temanmu tahan tawa).",
        'Minta teman di sebelah kananmu memberikan satu kritik jujur tentangmu. Jawab dengan "Terima kasih".',
        'Kirim pesan singkat (WA/Surat) ke orang tua/wali, bilang "Terima kasih sudah biayain aku sekolah".',
        "Berpura-puralah menjadi motivator terkenal selama 1 menit, beri nasihat ke teman-temanmu.",
        "Tulis satu ketakutanmu di kertas, remas kertasnya sekuat tenaga, lalu buang ke tong sampah.",
        "tutup mata lalu Maafkan satu orang yang pernah bikin kamu kesal. (Ucapkan dalam hati).",
        "Sapa dan ajak ngobrol satu orang di kelas yang jarang kamu ajak ngobrol.",
      ],
    },
    en: {
      think: [
        'Tell the most embarrassing "failure" event at school that you can laugh at now.',
        "If you were criticized by a teacher in front of the class, what would you feel? (Angry, embarrassed, or challenged?)",
        'What is your "anthem" or playlist that you listen to when you are sad to cheer up again?',
        "Have you ever felt like dropping out of school? What makes you keep going until today?",
        "How big is the influence of your mood on your learning spirit? (Scale 1-10).",
        "When was the last time you cried or got angry because of school matters?",
        "If you had the chance to talk for 1 minute with your sad self in the past, what would you want to say?",
      ],
      act: [
        "Make the silliest/ugliest face at your friends for 10 seconds. (Tell your friend to hold back laughter).",
        'Ask the friend on your right to give one honest critique about you. Answer with "Thank you".',
        'Send a short message (WA/Letter) to your parents/guardians saying "Thank you for funding my school".',
        "Pretend to be a famous motivator for 1 minute, give advice to your friends.",
        "Write one of your fears on a piece of paper, squeeze it as hard as you can, then throw it in the trash.",
        "Close your eyes and forgive one person who ever made you upset. (Say it in your heart).",
        "Greet and talk to one person in class who you rarely talk to.",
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
        current = [...Array(STRENGTH_PROMPTS[m].length).keys()];

      const rand = Math.floor(Math.random() * current.length);
      const idx = current[rand];

      setAvailableIndices((prev) => ({
        ...prev,
        [m]: current.filter((i) => i !== idx),
      }));

      setCard(STRENGTH_PROMPTS[m][idx]);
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
        <div className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-sm border-2 border-pink-100 mb-10 flex flex-col md:flex-row gap-6 items-center text-left relative overflow-hidden group hover:border-pink-300 transition-colors">
          <Icon
            icon="lucide:zap"
            size={150}
            className="absolute -right-10 -bottom-10 opacity-5 rotate-12 text-pink-500 pointer-events-none group-hover:rotate-0 transition-transform duration-500"
          />
          <div className="w-20 h-20 md:w-24 md:h-24 bg-pink-100 text-pink-600 rounded-[2rem] flex items-center justify-center shrink-0 border-4 border-white shadow-game z-10 group-hover:scale-110 transition-transform">
            <Icon icon="lucide:zap" size={40} />
          </div>
          <div className="z-10 flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-pink-100 text-pink-700 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-pink-200 shadow-sm">
                {t.sectionTitle}
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-pink-900 mb-3">
              {t.mainTitle}
            </h2>
            <p className="text-slate-600 font-medium leading-relaxed text-sm md:text-base">
              {t.desc}
            </p>
          </div>
        </div>

        <div className="text-center mb-10 md:mb-14 bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-[2.5rem] border-4 border-white shadow-lg max-w-3xl mx-auto">
          <div className="bg-pink-100 text-pink-600 w-20 h-20 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-game">
            <Icon icon="lucide:zap" size={40} />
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
            className="game-card bg-cyan-50 border-2 border-cyan-200 border-b-cyan-400 active:border-b-0 hover:bg-cyan-100 rounded-3xl p-8 text-left transition-all relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 text-cyan-600 group-hover:scale-110 transition-transform">
              <Icon icon="lucide:heart-handshake" size={100} />
            </div>
            <div className="bg-cyan-500 text-white w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-cyan-200 border-2 border-white relative z-10">
              <Icon icon="lucide:heart-handshake" size={40} />
            </div>
            <h3 className="text-3xl font-black text-cyan-900 mb-2 relative z-10">
              {t.thinkTitle}
            </h3>
            <p className="text-cyan-700 text-lg font-medium relative z-10">
              {t.thinkDesc}
            </p>
          </button>
          <button
            onClick={() => play("act")}
            className="game-card bg-pink-50 border-2 border-pink-200 border-b-pink-400 active:border-b-0 hover:bg-pink-100 rounded-3xl p-8 text-left transition-all relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 text-pink-600 group-hover:scale-110 transition-transform">
              <Icon icon="lucide:zap" size={100} />
            </div>
            <div className="bg-pink-500 text-white w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-pink-200 border-2 border-white relative z-10">
              <Icon icon="lucide:zap" size={40} />
            </div>
            <h3 className="text-3xl font-black text-pink-900 mb-2 relative z-10">
              {t.actTitle}
            </h3>
            <p className="text-pink-700 text-lg font-medium relative z-10">
              {t.actDesc}
            </p>
          </button>
        </div>
      </div>
    );
  }

  // Generate specific card content based on selected mode
  const currentCardContent = card || "";

  return (
    <div className="max-w-xl mx-auto pt-4 fade-in px-4">
      <div className="flex flex-col items-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-dark flex items-center gap-2 mb-2 justify-center">
          {t.modeTitle}:{" "}
          <span
            className={`px-4 py-1.5 rounded-full text-xl uppercase font-black tracking-wide ${mode === "think" ? "bg-cyan-100 text-cyan-700 border border-cyan-200" : "bg-pink-100 text-pink-700 border border-pink-200"}`}
          >
            {mode === "think" ? t.thinkTitle : t.actTitle}
          </span>
        </h2>
        <button
          onClick={() => setMode(null)}
          className="text-lg font-bold text-slate-400 hover:text-primary transition-colors mt-2"
        >
          {t.changeMode}
        </button>
      </div>

      <div
        className={`relative overflow-hidden rounded-[2.5rem] p-10 min-h-[350px] flex flex-col items-center justify-center text-center shadow-xl border-4 border-white transition-all duration-500 ${mode === "think" ? "bg-cyan-600" : "bg-pink-500"}`}
      >
        <div className="absolute top-0 right-0 p-8 opacity-10 text-white pointer-events-none">
          <Icon icon="lucide:quote" size={150} />
        </div>
        <div
          className={`transition-all duration-500 transform ${animating ? "opacity-0 translate-y-10 scale-90" : "opacity-100 translate-y-0 scale-100"}`}
        >
          <p className="text-3xl md:text-4xl font-black text-white leading-relaxed relative z-10 drop-shadow-md">
            "{currentCardContent}"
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
          className={`game-card px-10 py-4 rounded-2xl font-black text-white shadow-lg flex items-center gap-3 transform active:scale-95 transition-all border-b-4 ${mode === "think" ? "bg-cyan-600 border-b-cyan-800 hover:bg-cyan-700" : "bg-pink-500 border-b-pink-800 hover:bg-pink-600"}`}
        >
          <Icon icon="lucide:shuffle" size={24} />{" "}
          {mode === "think" ? t.otherQuestion : t.otherChallenge}
        </button>
      </div>
    </div>
  );
};

export default GameStrength;
