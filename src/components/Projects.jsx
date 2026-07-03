import ScrollReveal from './ScrollReveal'
import ProjectCard from './ProjectCard'
import { profile } from '../data/profile'

export default function Projects() {
  return (
    <section id="projects" className="relative py-32">
      <div className="max-w-main mx-auto px-8 lg:px-16">
        {/* Section header */}
        <ScrollReveal>
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-ice-400/40" />
              <span className="text-xs text-ice-400/60 tracking-[0.12em] uppercase">Projects</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              精选项目
            </h2>
            <p className="text-white/30 text-base mt-3 max-w-xl">
              每一次教学都是一段独特的旅程，以下是我近期的家教实践经历
            </p>
          </div>
        </ScrollReveal>

        {/* 项目卡片 — 交错布局 */}
        <div className="grid gap-6">
          {profile.projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.1}>
              <ProjectCard project={project} index={index} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
