import ParticlesBackground from './components/ui/ParticlesBackground'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Certifications from './components/sections/Certifications'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'

function App() {
  return (
    <div className="relative min-h-screen bg-dark-900 text-gray-100 overflow-x-hidden">
      {/* Animated particle background */}
      <ParticlesBackground />

      {/* Gradient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 -left-40 w-80 h-80 bg-primary-500/20 rounded-full blur-[100px] float-animation" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-accent-purple/20 rounded-full blur-[100px] float-animation-delayed" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-accent-pink/10 rounded-full blur-[100px] float-animation" />
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Certifications />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
