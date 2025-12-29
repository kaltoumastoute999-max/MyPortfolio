import 'bootstrap/dist/css/bootstrap.min.css'
import Navbar from "./Component/Navbar.jsx";
import Hero from "./Component/Hero.jsx";
import About from "./Component/About";
import Skills from "./Component/Skills";
import Projects from "./Component/Projects";
import Contact from "./Component/Contact";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}

export default App;
