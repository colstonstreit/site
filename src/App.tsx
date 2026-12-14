import Header from "./components/Header";
import About from "./components/About";
import RelevantExperience from "./components/Experience";
import Projects from "./components/FeaturedProject";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main>
      <div className="content">
        <Header />
        <About />
        <RelevantExperience />
        <Projects />
        <Footer />
      </div>
    </main>
  );
}
