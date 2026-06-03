"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"

export default function CtaSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 bg-secondary">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="text-5xl mb-6 inline-block"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            🍰
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-secondary-foreground mb-4 text-balance">
            جاهز تحلي يومك؟
          </h2>

          <p className="text-secondary-foreground/70 text-lg leading-relaxed mb-10 max-w-md mx-auto">
            اطلب دلوقتي على واتساب وهنوصلك في أسرع وقت ممكن!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/201006190025"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-bold hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
            >
              <span>اطلب على واتساب</span>
              <span className="text-xl">💬</span>
            </a>
            <Link
              href="/menu"
              className="border-2 border-secondary-foreground/30 text-secondary-foreground px-8 py-4 rounded-full text-lg font-bold hover:border-primary hover:text-primary hover:-translate-y-1 transition-all duration-300"
            >
              شوف المنيو
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
