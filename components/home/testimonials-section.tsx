"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const testimonials = [
  {
    name: "ندى محمد",
    text: "أحلى مولتن كيك جربته في حياتي! الشوكولاتة بتنز من جوا والطعم ده مش بيتنسى. هطلب تاني بالتأكيد.",
    stars: 5,
    avatar: "ن",
  },
  {
    name: "أحمد السيد",
    text: "الوافل عندهم ده في أعلى مستوى. مش بصدق إن في محل في شبين القناطر يعمل حاجة بالمستوى ده!",
    stars: 5,
    avatar: "أ",
  },
  {
    name: "مريم خالد",
    text: "التشيز كيك بلوتس من أجمل حاجة جربتها. التغليف جميل والطعم أجمل. هديت صديقتي بيه وبيضرب بالتلفون.",
    stars: 5,
    avatar: "م",
  },
]

export default function TestimonialsSection() {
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
            بيقولوا عنا إيه
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground text-balance">
            عملاؤنا بيحبونا
          </h2>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-lg hover:shadow-primary/10 transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex justify-end gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <span key={si} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground/80 text-sm leading-relaxed mb-6 text-right">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center justify-end gap-3">
                <div className="text-right">
                  <p className="font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-xs">عميل مميز</p>
                </div>
                <div className="w-10 h-10 bg-primary/20 text-primary rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {t.avatar}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
