import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project, index }) {
  const isEven = index % 2 === 0

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-2xl bg-gradient-to-br from-deep-700/40 to-deep-800/30 border border-white/[0.05] overflow-hidden glow-border transition-all duration-500 hover:border-ice-500/10"
    >
      {/* hover 光效 */}
      <div className="absolute inset-0 bg-ice-400/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

      <div className="relative z-10 p-8 lg:p-10">
        {/* 顶部标签行 */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-md bg-ice-500/10 border border-ice-500/20 text-xs text-ice-400 font-medium tracking-wide">
              {project.tag}
            </span>
            <span className="text-xs text-white/25 font-mono tracking-wide">{project.duration}</span>
          </div>
          <ArrowUpRight
            size={18}
            className="text-white/15 group-hover:text-ice-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300"
          />
        </div>

        {/* 标题 */}
        <h3 className="text-2xl font-semibold text-white mb-2 tracking-tight">
          {project.subject}
          <span className="text-white/20 font-normal ml-3 text-lg">· {project.student}</span>
        </h3>

        {/* 描述 */}
        <p className="text-white/45 leading-relaxed text-sm max-w-2xl mb-6">
          {project.description}
        </p>

        {/* 亮点标签 */}
        <div className="flex flex-wrap gap-2">
          {project.highlights.map((h) => (
            <span
              key={h}
              className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-xs text-white/40 group-hover:text-white/60 group-hover:border-white/[0.1] transition-colors duration-300"
            >
              {h}
            </span>
          ))}
        </div>

        {/* 底部装饰线 */}
        <div className="mt-8 h-px w-0 group-hover:w-full bg-gradient-to-r from-ice-400/30 to-transparent transition-all duration-700 ease-out" />
      </div>
    </motion.div>
  )
}
