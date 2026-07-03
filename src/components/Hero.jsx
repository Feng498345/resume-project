import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import ParticleField from './ParticleField'
import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* 粒子背景 */}
      <ParticleField />

      {/* 暗色遮罩 */}
      <div className="absolute inset-0 z-[1] hero-overlay pointer-events-none" />

      {/* 底部渐变过渡 */}
      <div className="absolute bottom-0 inset-x-0 h-64 z-[1] bg-gradient-to-t from-[#0a0e17] to-transparent pointer-events-none" />

      {/* 几何装饰线 */}
      <div className="absolute top-1/4 left-[10%] w-px h-32 bg-gradient-to-b from-transparent via-ice-400/10 to-transparent z-[1] hidden lg:block" />
      <div className="absolute top-1/3 right-[12%] w-px h-48 bg-gradient-to-b from-transparent via-ice-400/8 to-transparent z-[1] hidden lg:block" />
      <div className="absolute bottom-1/4 left-[15%] h-px w-48 bg-gradient-to-r from-transparent via-ice-400/8 to-transparent z-[1] hidden lg:block" />

      {/* 内容 */}
      <div className="relative z-10 max-w-main mx-auto px-8 lg:px-16 text-center">
        {/* 标签 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-ice-500/20 bg-ice-500/5 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-ice-400 animate-pulse-glow" />
          <span className="text-xs text-ice-400/80 tracking-[0.15em] uppercase">
            {profile.school}
          </span>
        </motion.div>

        {/* 大标题 */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tighter leading-none mb-6"
        >
          <span className="text-white">{profile.name}</span>
          <br />
          <span className="text-gradient">{profile.title}</span>
        </motion.h1>

        {/* 副标题 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto leading-relaxed"
        >
          {profile.tagline}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex items-center gap-4 justify-center"
        >
          <a
            href="#contact"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-ice-400 to-ice-600 text-white text-sm font-semibold tracking-wide hover:shadow-lg hover:shadow-ice-500/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
          >
            联系我
          </a>
          <a
            href="#about"
            className="px-8 py-3 rounded-full border border-white/10 text-white/60 text-sm hover:text-white hover:border-white/20 transition-all duration-300"
          >
            了解更多
          </a>
        </motion.div>
      </div>

      {/* 底部引导箭头 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} className="text-white/20" />
        </motion.div>
      </motion.div>
    </section>
  )
}
