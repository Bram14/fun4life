import React from "react";
import Icon from "./Icon";

export const MateriPD = ({ lang = "id" }) => {
  const t = {
    id: {
      category: "Materi Edukasi",
      title: "Rahasia Efikasi Diri",
      subtitle: "Pondasi mental juara menurut Albert Bandura.",
      whatIsTitle: "Apa itu Self-Efficacy?",
      whatIsContent: <>Sederhananya, <b>Self-Efficacy</b> adalah keyakinanmu bahwa: <br /><i className="font-bold text-dark text-lg">"Aku BISA melakukan tugas ini dan mengatasi tantangannya!"</i></>,
      whatIsContent2: "Ini berbeda dengan percaya diri biasa. Kamu mungkin percaya diri saat main game (Efikasi tinggi), tapi merasa tidak mampu saat pelajaran Matematika (Efikasi rendah). Efikasi diri menentukan seberapa keras kamu berusaha dan seberapa lama kamu bertahan saat menghadapi kesulitan.",
      threePillars: "3 Pilar Efikasi Diri",
      p1Title: "1. Magnitude (Tingkat Kesulitan)",
      p1Desc: <>Ini berkaitan dengan <b>seberapa sulit</b> tugas yang berani kamu hadapi. Magnitude mengukur level kesulitan di mana kamu merasa "Aku BISA melakukannya".</>,
      p1Situation: <><strong>🤔 Situasi:</strong> Kamu mungkin sangat yakin bisa mengerjakan PR harian (Level Mudah), tapi langsung ragu dan takut saat melihat soal Olimpiade atau Ujian Akhir (Level Sulit).</>,
      p1Tips: <><strong>💡 Tips:</strong> Jangan langsung melihat gunung yang tinggi. Pecah tugas sulit menjadi langkah-langkah kecil (tangga). Naiklah satu per satu!</>,
      p2Title: "2. Strength (Kekuatan Keyakinan)",
      p2Desc: <>Ini adalah tentang <b>ketahanan mental</b>. Seberapa kuat keyakinanmu bertahan saat menghadapi kegagalan, kritik, atau hambatan? Apakah kamu tipe yang sekali gagal langsung menyerah, atau bangkit lagi?</>,
      p2Situation: <><strong>🤔 Situasi:</strong> Saat mendapat nilai jelek, orang dengan <i>Strength</i> rendah akan berpikir "Aku memang bodoh". Orang dengan <i>Strength</i> tinggi berpikir "Caraku yang salah, aku harus ubah strategi".</>,
      p2Tips: <><strong>💡 Tips:</strong> Ingatlah keberhasilanmu di masa lalu. Kegagalan adalah sebuah kejadian, bukan identitasmu. Lakukan <i>self-talk</i> positif!</>,
      p3Title: "3. Generality (Luas Bidang)",
      p3Desc: <>Apakah keyakinan dirimu hanya berlaku di satu bidang saja (misal: hanya jago kandang), atau <b>menyebar</b> ke bidang lain? Generality adalah kemampuan mentransfer rasa percaya diri ke situasi baru.</>,
      p3Situation: <><strong>🤔 Situasi:</strong> "Aku jago main game strategi, berarti aku punya kemampuan menyusun rencana. Aku pasti bisa pakai skill itu untuk menyusun rencana belajar Matematika."</>,
      p3Tips: <><strong>💡 Tips:</strong> Cari pola kesamaan. Skill seperti "disiplin", "fokus", and "kerja keras" bisa dipakai di mana saja, baik di lapangan olahraga maupun di ruang kelas.</>,
      readyTitle: "Siap Melatih Mentalmu?",
      readyDesc: "Teori tanpa aksi hanya mimpi. Coba tantang dirimu melalui game interaktif yang sudah kami siapkan untuk melatih ketiga dimensi di atas!"
    },
    en: {
      category: "Educational Material",
      title: "The Secrets of Self-Efficacy",
      subtitle: "The foundation of a champion mindset according to Albert Bandura.",
      whatIsTitle: "What is Self-Efficacy?",
      whatIsContent: <>Simply put, <b>Self-Efficacy</b> is your belief that: <br /><i className="font-bold text-dark text-lg">"I CAN do this task and overcome its challenges!"</i></>,
      whatIsContent2: "This is different from regular self-confidence. You might feel confident playing games (high efficacy), but feel incapable during Mathematics class (low efficacy). Self-efficacy determines how hard you try and how long you persist when facing difficulties.",
      threePillars: "3 Pillars of Self-Efficacy",
      p1Title: "1. Magnitude (Difficulty Level)",
      p1Desc: <>This relates to <b>how difficult</b> the task is that you dare to face. Magnitude measures the level of difficulty where you feel "I CAN do it".</>,
      p1Situation: <><strong>🤔 Situation:</strong> You might be very confident in doing daily homework (Easy Level), but immediately doubt and feel afraid when seeing Olympiad questions or Final Exams (Hard Level).</>,
      p1Tips: <><strong>💡 Tips:</strong> Don't look straight at a high mountain. Break the difficult task into small steps (stairs). Climb them one by one!</>,
      p2Title: "2. Strength (Belief Strength)",
      p2Desc: <>This is about <b>mental resilience</b>. How strong does your belief remain when facing failures, criticisms, or obstacles? Are you the type to give up immediately upon failing once, or do you rise again?</>,
      p2Situation: <><strong>🤔 Situation:</strong> When getting bad grades, people with low <i>Strength</i> will think "I am just stupid". People with high <i>Strength</i> think "My method was wrong, I must change my strategy".</>,
      p2Tips: <><strong>💡 Tips:</strong> Remember your past successes. Failure is an event, not your identity. Practice positive <i>self-talk</i>!</>,
      p3Title: "3. Generality (Generality of Fields)",
      p3Desc: <>Does your self-belief only apply to one specific field (e.g. only a local champion), or does it <b>spread</b> to other fields? Generality is the ability to transfer self-confidence to new situations.</>,
      p3Situation: <><strong>🤔 Situation:</strong> "I am good at playing strategy games, which means I have the ability to formulate plans. I can definitely use that skill to set up a Math study plan."</>,
      p3Tips: <><strong>💡 Tips:</strong> Look for common patterns. Skills like "discipline", "focus", and "hard work" can be used anywhere, whether on the sports field or in the classroom.</>,
      readyTitle: "Ready to Train Your Mind?",
      readyDesc: "Theory without action is just a dream. Try challenging yourself through the interactive games we have prepared to train the three dimensions above!"
    }
  }[lang];

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 md:p-12 rounded-[2.5rem] shadow-xl border-4 border-white fade-in relative overflow-hidden">
      <div className="text-center mb-12">
        <span className="bg-purple-100 text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-purple-200">
          {t.category}
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-dark mt-4 mb-2">
          {t.title}
        </h2>
        <p className="text-slate-500 text-sm md:text-base max-w-xl mx-auto font-medium">
          {t.subtitle}
        </p>
      </div>
      <div className="space-y-12 text-sm md:text-base text-slate-600">
        {/* INTRO: APA ITU SELF EFFICACY */}
        <section className="bg-purple-50 p-6 md:p-8 rounded-[2rem] border-2 border-purple-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10 text-purple-600">
            <Icon icon="lucide:user-check" size={100} />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3 flex items-center justify-center gap-2 text-center">
              <Icon icon="lucide:sparkles" /> {t.whatIsTitle}
            </h3>
            <p className="leading-relaxed mb-4 text-slate-700 text-center">
              {t.whatIsContent}
            </p>
            <p className="leading-relaxed text-slate-700 text-center">
              {t.whatIsContent2}
            </p>
          </div>
        </section>

        <div className="relative">
          <div
            className="absolute inset-0 flex items-center"
            aria-hidden="true"
          >
            <div className="w-full border-t-2 border-slate-100"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white px-3 text-sm text-slate-400 font-bold uppercase tracking-wider">
              {t.threePillars}
            </span>
          </div>
        </div>

        {/* MAGNITUDE */}
        <section className="flex flex-col md:flex-row gap-5 md:gap-8 group">
          <div className="flex-shrink-0 w-20 h-20 rounded-3xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-2xl shadow-game border-2 border-white self-start group-hover:scale-110 transition-transform md:self-center">
            <Icon icon="lucide:bar-chart-3" size={32} />
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-2 text-center md:text-left">
              {t.p1Title}
            </h3>
            <p className="leading-relaxed mb-4 font-medium text-center md:text-left">
              {t.p1Desc}
            </p>
            <div className="bg-blue-50 p-5 rounded-2xl border-2 border-blue-100 text-blue-800 text-sm space-y-2">
              <p>
                {t.p1Situation}
              </p>
              <p>
                {t.p1Tips}
              </p>
            </div>
          </div>
        </section>

        {/* STRENGTH */}
        <section className="flex flex-col md:flex-row gap-5 md:gap-8 group">
          <div className="flex-shrink-0 w-20 h-20 rounded-3xl bg-pink-100 text-pink-600 flex items-center justify-center font-bold text-2xl shadow-game border-2 border-white self-start group-hover:scale-110 transition-transform md:self-center">
            <Icon icon="lucide:zap" size={32} />
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-pink-900 mb-2 text-center md:text-left">
              {t.p2Title}
            </h3>
            <p className="leading-relaxed mb-4 font-medium text-center md:text-left">
              {t.p2Desc}
            </p>
            <div className="bg-pink-50 p-5 rounded-2xl border-2 border-pink-100 text-pink-800 text-sm space-y-2">
              <p>
                {t.p2Situation}
              </p>
              <p>
                {t.p2Tips}
              </p>
            </div>
          </div>
        </section>

        {/* GENERALITY */}
        <section className="flex flex-col md:flex-row gap-5 md:gap-8 group">
          <div className="flex-shrink-0 w-20 h-20 rounded-3xl bg-green-100 text-green-600 flex items-center justify-center font-bold text-2xl shadow-game border-2 border-white self-start group-hover:scale-110 transition-transform md:self-center">
            <Icon icon="lucide:globe" size={32} />
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-green-900 mb-2 text-center md:text-left">
              {t.p3Title}
            </h3>
            <p className="leading-relaxed mb-4 font-medium text-center md:text-left">
              {t.p3Desc}
            </p>
            <div className="bg-green-50 p-5 rounded-2xl border-2 border-green-100 text-green-800 text-sm space-y-2">
              <p>
                {t.p3Situation}
              </p>
              <p>
                {t.p3Tips}
              </p>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-purple-600 to-indigo-600 p-8 rounded-[2.5rem] shadow-game text-center text-white relative overflow-hidden border-4 border-white">
          <div className="absolute top-0 left-0 w-full h-full bg-white opacity-10"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-black mb-3 text-center">
              {t.readyTitle}
            </h3>
            <p className="text-white/90 mb-6 text-sm max-w-lg mx-auto font-medium text-center">
              {t.readyDesc}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MateriPD;
