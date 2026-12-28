import './index.css'
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import About from './components/About';
import Contact from "./components/Contact";

function App() {
  return(
    <>
      <Navbar /> 
      <main>
        <Hero/>
        <About/>
        <Skills/>
        <Projects/>
        <Contact/>
      </main>
    </>
  )
}

export default App
