
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import "./App.css";

function App() {
  return (
    <>
      <header className="top-nav">
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-resume" href="/Srigouri_R_Nadig_Resume.html" target="_blank" rel="noreferrer">
          Resume
        </a>
      </header>

      <main>
        <Home />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  );
}

export default App;