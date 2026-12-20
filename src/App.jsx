import useActiveSection from "./hooks/useActiveSection";
import { sectionIds } from "./data/sections";
import Loader from "./components/Loader";
import Topbar from "./components/Topbar";
import BottomNav from "./components/BottomNav";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  // Shared by the top bar and the mobile bottom bar.
  const [active, setActive] = useActiveSection(sectionIds);

  return (
    <>
      <div className="grain-overlay"></div>
      <Topbar active={active} onNavigate={setActive} />

      <main className="page">
        <Hero />
        <div className="divider"></div>
        <Skills />
        <div className="divider"></div>
        <Projects />
        <div className="divider"></div>
        <Contact />
        <Footer />
      </main>

      <BottomNav active={active} onNavigate={setActive} />
      <Loader />
    </>
  );
}
