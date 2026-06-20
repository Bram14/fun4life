import React, { useState, useEffect } from "react";
import Layout from "./components/Layout";
import Home from "./components/Home";
import BidangPribadi from "./components/BidangPribadi";
import KepercayaanDiri from "./components/KepercayaanDiri";
import GameMagnitude from "./components/GameMagnitude";
import GameStrength from "./components/GameStrength";
import GameGenerality from "./components/GameGenerality";
import MateriPD from "./components/MateriPD";
import About from "./components/About";
import Contact from "./components/Contact";
import CurhatAnonym from "./components/CurhatAnonym";
import RuangRefleksi from "./components/RuangRefleksi";
import FinishReward from "./components/FinishReward";
import VideoInspiratif from "./components/VideoInspiratif";
import FeatureLocked from "./components/FeatureLocked";
import "./firebase"; // Initialize Firebase Auth & Firestore

export const App = () => {
  const [history, setHistory] = useState([{ name: "home", data: null }]);
  const [searchTerm, setSearchTerm] = useState("");
  const currentPage = history[history.length - 1];

  const [lang, setLang] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("lang") || "id";
    }
    return "id";
  });

  const toggleLang = () => {
    setLang((prev) => (prev === "id" ? "en" : "id"));
  };

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  const navigate = (pageName, data = null) => {
    if (pageName !== "home") setSearchTerm("");
    if (pageName === "back") {
      if (history.length > 1) setHistory((prev) => prev.slice(0, -1));
    } else {
      setHistory((prev) => [...prev, { name: pageName, data: data }]);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    const { name, data } = currentPage;
    switch (name) {
      case "home":
        return (
          <Home
            navigate={navigate}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            lang={lang}
          />
        );
      case "bidang-pribadi":
        return <BidangPribadi navigate={navigate} lang={lang} />;
      case "efikasi-diri":
        return <KepercayaanDiri navigate={navigate} lang={lang} />;
      case "game-magnitude":
        return <GameMagnitude navigate={navigate} lang={lang} />;
      case "game-strength":
        return <GameStrength navigate={navigate} lang={lang} />;
      case "game-generality":
        return <GameGenerality navigate={navigate} lang={lang} />;
      case "materi-pd":
        return <MateriPD lang={lang} />;
      case "about":
        return <About navigate={navigate} lang={lang} />;
      case "contact":
        return <Contact navigate={navigate} lang={lang} />;
      case "curhat-anonym":
        return <CurhatAnonym navigate={navigate} lang={lang} />;
      case "ruang-refleksi":
        return <RuangRefleksi navigate={navigate} lang={lang} />;
      case "finish-reward":
        return <FinishReward navigate={navigate} lang={lang} />;
      case "video-inspiratif":
        return <VideoInspiratif navigate={navigate} lang={lang} />;
      case "feature-locked":
        return <FeatureLocked feature={data} navigate={navigate} lang={lang} />;
      default:
        return (
          <Home
            navigate={navigate}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            lang={lang}
          />
        );
    }
  };

  return (
    <Layout
      navigate={navigate}
      activePage={currentPage.name}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      lang={lang}
      toggleLang={toggleLang}
    >
      {renderPage()}
    </Layout>
  );
};

export default App;
