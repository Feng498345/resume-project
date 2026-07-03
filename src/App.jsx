import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutCard from './components/AboutCard'
import Projects from './components/Projects'
import Strengths from './components/Strengths'
import ContactFooter from './components/ContactFooter'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <Navbar />
      <main>
        <Hero />
        <AboutCard />
        <Projects />
        <Strengths />
      </main>
      <ContactFooter />
    </div>
  )
}
