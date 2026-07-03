import { motion } from 'framer-motion'
import { Phone, Mail, MessageCircle, ArrowUpRight } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import { profile } from '../data/profile'

export default function ContactFooter() {
  return (
    <section id="contact" className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* 顶部渐变过渡 */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-[#0a0e17] to-transparent pointer-events-none z-10" />

      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-ice-400/[0.015] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-ice-600/[0.02] rounded-full blur-3xl" />
        {/* 网格线 */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,180,216,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,180,216,0.3) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="relative z-20 max-w-main mx-auto px-8 lg:px-16 w-full text-center">
        <ScrollReveal>
          {/* 标签 */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-ice-500/15 bg-ice-500/5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-ice-400" />
            <span className="text-xs text-ice-400/70 tracking-[0.12em] uppercase">Contact</span>
          </div>

          {/* 大标题 */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-6">
            期待与你
            <br />
            <span className="text-gradient">建立连接</span>
          </h2>

          <p className="text-white/30 text-lg max-w-lg mx-auto mb-14">
            如果你正在寻找一位耐心且专业的家教老师，欢迎随时联系我
          </p>

          {/* 联系方式大卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
            {[
              { icon: Phone, label: '电话', value: profile.contact.phone, href: `tel:${profile.contact.phone}` },
              { icon: Mail, label: '邮箱', value: profile.contact.email, href: `mailto:${profile.contact.email}` },
              { icon: MessageCircle, label: '微信', value: profile.contact.wechat, href: null },
            ].map((item) => {
              const Icon = item.icon
              const Card = item.href ? 'a' : 'div'
              const cardProps = item.href ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' } : {}

              return (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                >
                  <Card
                    {...cardProps}
                    className="block group relative rounded-2xl bg-gradient-to-br from-deep-700/50 to-deep-800/30 border border-white/[0.05] p-8 hover:border-ice-500/15 transition-all duration-500 glow-border overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-ice-400/[0.02] rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="relative z-10">
                      <Icon size={24} className="text-ice-400/50 mb-4 group-hover:text-ice-400 transition-colors" />
                      <div className="text-[10px] text-white/25 tracking-wide uppercase mb-2">{item.label}</div>
                      <div className="text-base font-medium text-white/70 group-hover:text-white transition-colors break-all">
                        {item.value}
                      </div>
                      {item.href && (
                        <ArrowUpRight
                          size={14}
                          className="absolute top-4 right-4 text-white/10 group-hover:text-ice-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300"
                        />
                      )}
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* 底部 */}
          <p className="text-white/15 text-sm">
            © {new Date().getFullYear()} {profile.name} · Designed with care
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
