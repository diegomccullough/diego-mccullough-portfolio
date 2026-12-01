import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import FeaturedCollegeSwipe from './components/FeaturedCollegeSwipe'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <FeaturedCollegeSwipe />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
