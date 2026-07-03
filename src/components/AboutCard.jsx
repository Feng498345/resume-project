import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import { profile } from '../data/profile'

const contactIcons = {
  phone: Phone,
  email: Mail,
  wechat: MessageCircle,
  location: MapPin,
}

const contactLabels = {
  phone: '电话',
  email: '邮箱',
  wechat: '微信',
  location: '所在地',
}

export default function AboutCard() {
  return (
    <section id="about" className="relative py-32">
      <div className="max-w-main mx-auto px-8 lg:px-16">
        <ScrollReveal>
          <div className="relative rounded-2xl bg-gradient-to-br from-deep-700/60 to-deep-800/40 border border-white/[0.06] overflow-hidden glow-border transition-shadow duration-500">
            {/* 顶部微弱光效 */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-ice-400/[0.02] rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid lg:grid-cols-[320px_1fr] gap-0">
              {/* 左侧：头像区域 */}
              <div className="relative flex flex-col items-center justify-center p-12 border-b lg:border-b-0 lg:border-r border-white/[0.05] bg-black/10">
                {/* 头像占位 */}
                <div className="w-40 h-40 rounded-2xl bg-gradient-to-br from-ice-500/10 to-ice-600/5 border border-ice-500/20 flex items-center justify-center mb-6 overflow-hidden">
                  <span className="text-6xl font-bold text-ice-400/40 select-none">
                    枫
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white">{profile.name}</h3>
                <p className="text-sm text-white/40 mt-1">{profile.title}</p>
                <p className="text-xs text-ice-400/60 mt-0.5">{profile.school}</p>
              </div>

              {/* 右侧：介绍 + 联系方式 */}
              <div className="p-10 lg:p-14 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 mb-6">
                  <span className="w-8 h-px bg-ice-400/40" />
                  <span className="text-xs text-ice-400/60 tracking-[0.12em] uppercase">About</span>
                </div>

                <p className="text-white/55 leading-relaxed text-base max-w-xl mb-8">
                  {profile.about}
                </p>

                {/* 联系方式行 */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {Object.entries(profile.contact).map(([key, value]) => {
                    const Icon = contactIcons[key]
                    return (
                      <motion.div
                        key={key}
                        whileHover={{ y: -2 }}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-ice-500/15 transition-colors duration-300 group cursor-default"
                      >
                        <Icon size={16} className="text-ice-400/60 group-hover:text-ice-400 transition-colors flex-shrink-0" />
                        <div className="min-w-0">
                          <div className="text-[10px] text-white/25 tracking-wide uppercase">{contactLabels[key]}</div>
                          <div className="text-sm text-white/70 truncate">{value}</div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
