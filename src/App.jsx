import globalStyle from "./styles/globalStyle";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Partners from "./components/Partners";
import Residencies from "./components/Residencies";
import OurValue from "./components/OurValue";
import Contact from "./components/Contact";
import GetStarted from "./components/GetStarted";
import Footer from "./components/Footer";

/* ─── APP ────────────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <style>{globalStyle}</style>
      <Navbar />
      <Hero />
      <Partners />
      <Residencies />
      <OurValue />
      <Contact />
      <GetStarted />
      <Footer />
    </>
  );
}