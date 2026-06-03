"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const features = [
  {
    icon: "🎂",
    title: "حلويات طازجة يومياً",
    description: "كل حاجة بتتعمل بأيادي ماهرة من أجود المكونات الطازجة.",
  },
  {
    icon: "🚀",
    title: "توصيل سريع",
    description: "بنوصللك الطلب في أسرع وقت وبأمان تام على بابك.",
  },
  {
    icon: "💝",
    title: "طعم بيخليك ترجع",
    description: "وصفات سرية وطعم مميز هيخليك تطلب تاني وتاني وتاني.",
  },
  {
    icon: "✨",
    title: "تغليف فاخر",
    description: "تغليف أنيق ومميز يخلي كل طلب هدية جميلة بذاتها.",
  },
]

export default function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            ليه حاجة حلوة؟
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground text-balance">
            تجربة مختلفة من أول لقمة
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-card border border-border rounded-2xl p-6 text-center shadow-sm hover:shadow-lg hover:shadow-primary/10 transition-shadow duration-300 group"
            >
              <motion.div
                className="text-4xl mb-4 inline-block"
                whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.4 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-foreground font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
