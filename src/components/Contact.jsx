import React from "react";
import Icon from "./Icon";

export const Contact = ({ navigate, lang = "id" }) => {
  const t = {
    id: {
      title: "Hubungi Kami",
      subtitle: "Punya pertanyaan, kritik, atau saran? Jangan ragu untuk menghubungi tim Bimbingan Konseling kami."
    },
    en: {
      title: "Contact Us",
      subtitle: "Have questions, criticisms, or suggestions? Feel free to contact our Guidance Counseling team."
    }
  }[lang];

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[60vh] fade-in px-4">
      <div className="max-w-lg w-full bg-white/90 backdrop-blur-xl p-8 rounded-[3rem] shadow-xl border-4 border-white text-center relative overflow-hidden">
        <div className="bg-purple-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-primary shadow-game border-4 border-white">
          <Icon icon="lucide:phone" size={40} />
        </div>
        <h2 className="text-3xl font-black text-dark mb-4">{t.title}</h2>
        <p className="text-slate-500 mb-8 leading-relaxed font-medium">
          {t.subtitle}
        </p>
        <div className="space-y-4 text-left font-bold">
          <a
            href="https://www.instagram.com/bimbingan_kosenling?igsh=MXU5b3o5cnZnczc1bg%3D%3D&utm_source=qr"
            target="_blank"
            className="game-card flex items-center gap-4 p-4 rounded-2xl border-2 border-slate-100 hover:border-pink-200 hover:bg-pink-50 transition-all group cursor-pointer bg-white border-b-4 border-b-slate-200 hover:border-b-pink-300"
          >
            <div className="bg-pink-100 text-pink-600 p-3 rounded-xl group-hover:scale-110 transition">
              <Icon icon="cib:instagram" size={24} />
            </div>
            <div>
              <h4 className="font-bold text-slate-700">Instagram</h4>
              <p className="text-xs text-slate-400 font-medium">
                @bimbingan_kosenling
              </p>
            </div>
            <div className="ml-auto text-slate-300 group-hover:text-pink-400">
              <Icon icon="lucide:external-link" size={20} />
            </div>
          </a>
          <a
            href="https://www.tiktok.com/@bimbingankoseling?_r=1&_t=ZS-91YgyBuRZPb"
            target="_blank"
            className="game-card flex items-center gap-4 p-4 rounded-2xl border-2 border-slate-100 hover:border-black hover:bg-gray-50 transition-all group cursor-pointer bg-white border-b-4 border-b-slate-200 hover:border-b-gray-400"
          >
            <div className="bg-gray-800 text-white p-3 rounded-xl group-hover:scale-110 transition">
              <Icon icon="cib:tiktok" size={24} />
            </div>
            <div>
              <h4 className="font-bold text-slate-700">TikTok</h4>
              <p className="text-xs text-slate-400 font-medium">
                @bimbingankoseling
              </p>
            </div>
            <div className="ml-auto text-slate-300 group-hover:text-black">
              <Icon icon="lucide:external-link" size={20} />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
