import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WorkSection from "./components/WorkSection";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ChatBot from "./components/ChatBot";
import "./App.css";
import LiveClock from "./components/LiveClock";


function App() {
  return (
    <div className="portfolio">
      <Navbar />

      <main>
        <Hero />
        <LiveClock />
        <About />
        <WorkSection />
        <Experience />
        <Contact />
      </main>

      <Footer />
      <ChatBot />
    </div>
  );
}

export default App;
