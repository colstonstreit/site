import Header from "./components/Header";
import StickyNav from "./components/StickyNav";
import Hero from "./components/Hero";
import DebugLog from "./components/DebugLog";
import WorkExperience from "./components/Experience";
import Projects from "./components/FeaturedProject";
import About from "./components/About";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <StickyNav />
      <main>
        <Hero />
        <div className="container">
          <WorkExperience />
          <DebugLog />
          <Projects />
          <About />
        </div>
      </main>
      <div className="container">
        <Footer />
      </div>
    </>
  );
}
