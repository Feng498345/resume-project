import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { profile } from '../data/profile'
import * as LucideIcons from 'lucide-react'

export default function Strengths() {
  return (
    <section id="strengths" className="relative py-32">
      <div className="max-w-main mx-auto px-8 lg:px-16">
        {/* Section header */}
        <ScrollReveal>
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-ice-400/40" />
              <span className="text-xs text-ice-400/60 tracking-[0.12em] uppercase">Strengths</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              个人优势
            </h2>
            <p className="text-white/30 text-base mt-3 max-w-xl">
              综合能力标签，每一项都来自真实教学实践的沉淀
            </p>
          </div>
        </ScrollReveal>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {profile.strengths.map((item, index) => {
            const Icon = LucideIcons[item.icon] || LucideIcons.Zap
            return (
              <ScrollReveal key={item.label} delay={index * 0.08}>
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25 }}
                  className="group relative h-full rounded-2xl bg-gradient-to-br from-deep-700/40 to-deep-800/20 border border-white/[0.04] p-8 hover:border-ice-500/10 transition-all duration-500 glow-border overflow-hidden"
                >
                  {/* hover 亮点 */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-ice-400/[0.02] rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-ice-500/10 border border-ice-500/15 flex items-center justify-center mb-5 group-hover:bg-ice-500/15 group-hover:border-ice-500/25 transition-colors duration-300">
                      <Icon size={20} className="text-ice-400 group-hover:text-ice-300 transition-colors" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{item.label}</h3>
                    <p className="text-sm text-white/35 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
