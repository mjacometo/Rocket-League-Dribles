import "../styles/fonts.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { WhatIsRL } from "./components/WhatIsRL";
import { Fundamentals } from "./components/Fundamentals";
import { Mechanics } from "./components/Mechanics";
import { MechanicsLibrary } from "./components/MechanicsLibrary";
import { Training } from "./components/Training";
import { Strategies } from "./components/Strategies";
import { ProPlayers } from "./components/ProPlayers";
import { Videos } from "./components/Videos";
import { Quiz } from "./components/Quiz";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div style={{ background: "#080b14", minHeight: "100vh", color: "#e8eaf0", fontFamily: "var(--font-body)" }}>
      <Navbar />
      <Hero />
      <WhatIsRL />
      <Fundamentals />
      <Mechanics />
      <MechanicsLibrary />
      <Training />
      <Strategies />
      <ProPlayers />
      <Videos />
      <Quiz />
      <Footer />
    </div>
  );
}
