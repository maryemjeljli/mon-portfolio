import Navbar from './components/Navbar'
import HeroScrollSection from './components/HeroScrollSection'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Services from './components/Services'

import GlobalBackground from './components/GlobalBackground'

function App() {
  return (
    <div className="relative">
      <GlobalBackground />
      <Navbar />
      <HeroScrollSection />
     
      <About />
      <Projects />
       <Services />
      <Contact />

    </div>
  )
}

export default App