import { motion, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

// 滚动渐显包装组件
export default function ScrollReveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: '-60px' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
