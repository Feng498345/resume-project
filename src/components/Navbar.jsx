import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a0e17]/80 backdrop-blur-xl border-b border-white/[0.04] shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-main mx-auto px-8 lg:px-16 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-ice-400 to-ice-600 flex items-center justify-center text-white font-bold text-sm">
            枫
          </div>
          <span className="text-white/80 text-sm font-medium tracking-wide group-hover:text-white transition-colors">
            枫某人
          </span>
        </a>

        {/* Nav links + CTA */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm text-white/50 hover:text-ice-400 transition-colors tracking-wide">
            关于我
          </a>
          <a href="#projects" className="text-sm text-white/50 hover:text-ice-400 transition-colors tracking-wide">
            项目经历
          </a>
          <a href="#strengths" className="text-sm text-white/50 hover:text-ice-400 transition-colors tracking-wide">
            个人优势
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-ice-500/10 border border-ice-500/25 text-ice-400 text-sm font-medium hover:bg-ice-500/20 hover:border-ice-500/40 transition-all duration-300"
          >
            <Phone size={14} />
            联系我
          </a>
        </div>
      </div>
    </motion.nav>
  )
}
