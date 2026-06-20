import React, { useState, useEffect } from "react";
import Icon from "./Icon";

export const Layout = ({
  children,
  navigate,
  activePage,
  searchTerm,
  setSearchTerm,
  lang = "id",
  toggleLang,
}) => {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "light";
    }
    return "light";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const labels = {
    id: {
      searchPlaceholder: "Cari materi atau game...",
      themeLight: "Mode Cerah",
      themeDark: "Mode Gelap",
      back: "Kembali",
      home: "Beranda",
      searchResults: "Menampilkan hasil:",
      footerTitle: "© 2025 Fun4Life - Website Layanan Bimbingan Konseling",
      footerSubtitle: "Dibuat oleh Mahasiswa Bimbingan Konseling",
    },
    en: {
      searchPlaceholder: "Search materials or games...",
      themeLight: "Light Mode",
      themeDark: "Dark Mode",
      back: "Back",
      home: "Home",
      searchResults: "Showing results for:",
      footerTitle: "© 2025 Fun4Life - Guidance Counseling Service Website",
      footerSubtitle: "Made by Guidance Counseling Students",
    }
  }[lang];

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Decorative floating blobs and icons */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="shape-blob w-96 h-96 bg-purple-400 rounded-full top-[-10%] left-[-10%] mix-blend-multiply opacity-35"></div>
        <div className="shape-blob w-[32rem] h-[32rem] bg-pink-300 rounded-full top-[15%] right-[-15%] mix-blend-multiply animation-delay-2000 opacity-35"></div>
        <div className="shape-blob w-80 h-80 bg-cyan-300 rounded-full bottom-[-5%] left-[15%] mix-blend-multiply animation-delay-4000 opacity-35"></div>
        
        <div className="absolute top-[15%] left-[5%] text-purple-400 animate-float opacity-45">
          <Icon icon="lucide:joystick" size={64} />
        </div>
        <div className="absolute top-[20%] right-[8%] text-pink-400 animate-float-delayed opacity-45">
          <Icon icon="lucide:gamepad-2" size={80} />
        </div>
        <div className="absolute bottom-[20%] left-[8%] text-blue-400 animate-bounce opacity-35">
          <Icon icon="lucide:ghost" size={56} />
        </div>
      </div>

      {/* Navigation bar */}
      <nav className="fixed top-0 w-full glass-nav z-50 h-20 transition-all">
        <div className="max-w-7xl w-full mx-auto px-4 md:px-8 h-full flex justify-between items-center">
          <div
            className="flex items-center gap-3 cursor-pointer group select-none"
            onClick={() => navigate("home")}
          >
            <div className="bg-primary text-white p-2.5 rounded-xl shadow-game group-hover:rotate-12 transition-transform duration-300 border-2 border-white">
              <Icon icon="lucide:gamepad-2" className="text-2xl" />
            </div>
            <span className="text-2xl md:text-3xl font-black tracking-tight text-dark group-hover:text-primary transition-colors">
              Fun4Life
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-white rounded-full px-5 py-3 border-2 border-purple-100 focus-within:border-primary focus-within:shadow-lg transition-all w-80">
              <Icon
                icon="lucide:search"
                className="text-slate-400 mr-3"
                size={24}
              />
              <input
                type="text"
                placeholder={labels.searchPlaceholder}
                className="bg-transparent border-none outline-none text-lg w-full placeholder:text-slate-400 text-slate-700 font-medium"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  if (activePage !== "home" && e.target.value.length > 0)
                    navigate("home");
                }}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                  className="text-slate-400 hover:text-red-500"
                >
                  <Icon icon="lucide:x" size={20} />
                </button>
              )}
            </div>

            {/* Language Toggle Button */}
            <button
              onClick={toggleLang}
              className="game-card flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-50 border-2 border-purple-100 hover:border-primary text-primary shadow-sm hover:shadow-md transition-all active:scale-95 border-b-4 border-b-purple-200 font-black text-sm tracking-wider"
              title={lang === "id" ? "Switch to English" : "Ubah ke Bahasa Indonesia"}
              aria-label="Toggle Language"
            >
              <span>{lang === "id" ? "🇮🇩 ID" : "🇬🇧 EN"}</span>
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="game-card flex items-center justify-center p-3 rounded-xl bg-white hover:bg-slate-50 border-2 border-purple-100 hover:border-primary text-primary shadow-sm hover:shadow-md transition-all active:scale-95 border-b-4 border-b-purple-200"
              title={theme === "light" ? labels.themeDark : labels.themeLight}
              aria-label="Toggle Theme"
            >
              <Icon
                icon={theme === "light" ? "lucide:moon" : "lucide:sun"}
                size={22}
                className="transition-transform duration-300 hover:rotate-12"
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow pt-28 md:pt-32 px-4 md:px-8 max-w-7xl mx-auto w-full relative z-10 fade-in pb-10">
        {activePage !== "home" &&
          activePage !== "efikasi-diri" &&
          activePage !== "feature-locked" && (
            <button
              onClick={() =>
                navigate(
                  activePage.includes("game-") ||
                    activePage === "finish-reward" ||
                    activePage === "video-inspiratif" ||
                    activePage === "ruang-refleksi" ||
                    activePage === "curhat-anonym" ||
                    activePage === "materi-pd"
                    ? "efikasi-diri"
                    : "home",
                )
              }
              className="game-card mb-8 flex items-center gap-2 text-slate-600 hover:text-white hover:bg-primary font-bold transition-all group bg-white px-5 py-2.5 rounded-full w-fit border-b-4 border-slate-200 hover:border-b-primaryHover text-lg"
            >
              <Icon icon="lucide:arrow-left" size={24} />{" "}
              <span>{labels.back}</span>
            </button>
          )}

        {activePage === "efikasi-diri" && (
          <button
            onClick={() => navigate("home")}
            className="game-card mb-4 flex items-center gap-2 text-slate-600 hover:text-white hover:bg-primary font-bold transition-all group bg-white px-5 py-2.5 rounded-full w-fit border-b-4 border-slate-200 hover:border-b-primaryHover text-lg"
          >
            <Icon icon="lucide:arrow-left" size={24} /> <span>{labels.home}</span>
          </button>
        )}

        {searchTerm && activePage === "home" && (
          <div className="mb-8 flex items-center gap-2 text-slate-600 bg-white p-4 rounded-2xl w-fit shadow-sm border border-purple-50">
            <Icon icon="lucide:search" size={24} />
            <span>
              {labels.searchResults}{" "}
              <b className="text-primary">"{searchTerm}"</b>
            </span>
          </div>
        )}

        {children}
      </main>

      {/* Footer */}
      <footer className="py-10 text-center text-slate-500 text-lg border-t-2 border-purple-100 bg-white/60 backdrop-blur-md mt-auto relative z-10">
        <div className="container mx-auto px-4">
          <p className="font-bold mb-2 text-dark">
            {labels.footerTitle}
          </p>
          <p className="text-base font-medium opacity-70">
            {labels.footerSubtitle}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
