import React from "react";
import Icon from "./Icon";

export const RuangRefleksi = ({ navigate, lang = "id" }) => {
  const emojis = ["😊", "😐", "😔", "😮", "💪"];

  const t = {
    id: {
      title: "Ruang Refleksi",
      subtitle: "“Yuk, pahami dirimu setelah belajar!”",
      name: "Nama",
      nameEx: 'Contoh: "Ahmad"',
      q1: "Apa yang kamu pelajari hari ini?",
      q1Ex: 'Contoh: "Hari ini aku belajar tentang keyakinan diri dan cara menghadapi tantangan."',
      q2: "Bagaimana perasaanmu setelah mempelajarinya?",
      q3: "Apa perubahan yang kamu rasakan setelah belajar materi ini?",
      q3Ex: 'Contoh: "Aku jadi lebih yakin bahwa aku mampu mencoba meskipun awalnya ragu."',
      q4: "Hal apa yang ingin kamu coba mulai hari ini?",
      q4Ex: 'Contoh: "Aku ingin lebih berani menyampaikan pendapat."',
      q5: "Kalimat penguat untuk diriku:",
      q5Ex: 'Contoh: "Aku mampu berkembang sedikit demi sedikit."',
      writeDown: "Jawab pertanyaan di atas tulis di buku catatan pribadimu ya! ✨",
      backHome: "Kembali ke Beranda"
    },
    en: {
      title: "Reflection Room",
      subtitle: "“Let's understand yourself after learning!”",
      name: "Name",
      nameEx: 'Example: "Ahmad"',
      q1: "What did you learn today?",
      q1Ex: 'Example: "Today I learned about self-belief and how to face challenges."',
      q2: "How do you feel after learning it?",
      q3: "What changes do you feel after learning this material?",
      q3Ex: 'Example: "I became more confident that I can try even though I was doubtful at first."',
      q4: "What thing do you want to try starting today?",
      q4Ex: 'Example: "I want to be more brave in expressing my opinions."',
      q5: "Affirmation statement for myself:",
      q5Ex: 'Example: "I am capable of growing step by step."',
      writeDown: "Write down the answers to the questions above in your personal notebook! ✨",
      backHome: "Back to Home"
    }
  }[lang];

  return (
    <div className="max-w-3xl mx-auto px-2 md:px-4 py-8 fade-in">
      <div className="text-center mb-10 bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-[2.5rem] border-4 border-white shadow-lg max-w-2xl mx-auto relative">
        <div className="absolute top-4 left-6 text-yellow-400 animate-pulse">
          <Icon icon="lucide:sparkles" size={32} />
        </div>
        <div className="absolute bottom-4 right-6 text-pink-400 animate-bounce">
          <Icon icon="lucide:heart" size={24} />
        </div>
        <div className="bg-yellow-100 w-24 h-24 rounded-[2.5rem] flex items-center justify-center mx-auto mb-4 text-yellow-600 shadow-game border-4 border-white rotate-3">
          <Icon icon="lucide:book-heart" size={48} />
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-dark mb-2">
          {t.title}
        </h2>
        <p className="text-slate-600 font-bold text-lg leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      <div className="bg-white rounded-[3rem] p-6 md:p-10 shadow-xl border-4 border-white">
        <div className="space-y-6 md:space-y-8">
          {/* Kolom Nama */}
          <div className="bg-slate-50/50 p-5 rounded-[2rem] border border-slate-200">
            <label className="block text-slate-700 font-black text-lg md:text-xl mb-3 flex items-start gap-2">
              <span className="bg-slate-400 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm shrink-0 mt-0.5">
                <Icon icon="lucide:user" size={16} />
              </span>
              {t.name}
            </label>
            <div className="w-full bg-white/50 border-2 border-slate-200/50 rounded-2xl p-4 font-medium text-slate-500 italic">
              {t.nameEx}
            </div>
          </div>

          <div className="bg-purple-50/50 p-5 rounded-[2rem] border border-purple-100">
            <label className="block text-primary font-black text-lg md:text-xl mb-3 flex items-start gap-2">
              <span className="bg-primary text-white w-7 h-7 rounded-full flex items-center justify-center text-sm shrink-0 mt-0.5">
                1
              </span>
              {t.q1}
            </label>
            <div className="w-full bg-white/50 border-2 border-purple-200/50 rounded-2xl p-4 font-medium text-slate-500 italic">
              {t.q1Ex}
            </div>
          </div>

          <div className="bg-blue-50/50 p-5 rounded-[2rem] border border-blue-100">
            <label className="block text-blue-600 font-black text-lg md:text-xl mb-3 flex items-start gap-2">
              <span className="bg-blue-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm shrink-0 mt-0.5">
                2
              </span>
              {t.q2}
            </label>
            <div className="flex flex-wrap gap-3 md:gap-4 justify-center md:justify-start bg-white/50 p-3 rounded-2xl border-2 border-blue-200/50 w-fit">
              {emojis.map((emoji, idx) => (
                <span
                  key={idx}
                  className="text-4xl md:text-5xl opacity-80 cursor-default"
                >
                  {emoji}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-green-50/50 p-5 rounded-[2rem] border border-green-100">
            <label className="block text-green-600 font-black text-lg md:text-xl mb-3 flex items-start gap-2">
              <span className="bg-green-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm shrink-0 mt-0.5">
                3
              </span>
              {t.q3}
            </label>
            <div className="w-full bg-white/50 border-2 border-green-200/50 rounded-2xl p-4 font-medium text-slate-500 italic">
              {t.q3Ex}
            </div>
          </div>

          <div className="bg-amber-50/50 p-5 rounded-[2rem] border border-amber-100">
            <label className="block text-amber-600 font-black text-lg md:text-xl mb-3 flex items-start gap-2">
              <span className="bg-amber-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm shrink-0 mt-0.5">
                4
              </span>
              {t.q4}
            </label>
            <div className="w-full bg-white/50 border-2 border-amber-200/50 rounded-2xl p-4 font-medium text-slate-500 italic">
              {t.q4Ex}
            </div>
          </div>

          <div className="bg-pink-50/50 p-5 rounded-[2rem] border border-pink-100 relative overflow-hidden group">
            <Icon
              icon="lucide:quote"
              size={80}
              className="absolute right-2 top-2 text-pink-200 opacity-50 rotate-12 pointer-events-none"
            />
            <label className="block text-pink-600 font-black text-lg md:text-xl mb-3 flex items-start gap-2 relative z-10">
              <span className="bg-pink-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm shrink-0 mt-0.5">
                5
              </span>
              {t.q5}
            </label>
            <div className="w-full bg-white/50 border-2 border-pink-200/50 rounded-2xl p-4 font-bold italic text-slate-500 text-lg relative z-10">
              {t.q5Ex}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center pt-8 border-t-2 border-slate-100">
          <div className="bg-yellow-50 text-yellow-800 font-bold px-6 py-3 rounded-2xl border-2 border-yellow-200 mb-6 text-center shadow-sm">
            <Icon
              icon="lucide:notebook-pen"
              className="inline-block mb-1 mr-2"
              size={20}
            />
            {t.writeDown}
          </div>
          <button
            onClick={() => navigate("home")}
            className="game-card bg-white text-dark font-black px-8 py-3.5 rounded-2xl flex items-center justify-center gap-2 border-2 border-slate-200 border-b-4 hover:border-primary hover:border-b-primaryHover hover:text-primary transition-all shadow-sm"
          >
            <Icon icon="lucide:home" size={20} /> {t.backHome}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RuangRefleksi;
