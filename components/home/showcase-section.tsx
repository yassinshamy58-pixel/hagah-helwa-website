"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"

const showcaseItems = [
  {
    image: "/images/molten-cake.png",
    title: "مولتن كيك",
    subtitle: "كيكة الشوكولاتة المذابة",
    badge: "الأكثر طلباً",
    badgeColor: "bg-primary text-primary-foreground",
  },
  {
    image: "/images/waffle.png",
    title: "وافل فراولة",
    subtitle: "وافل بلجيكي مع كريمة",
    badge: "جديد",
    badgeColor: "bg-secondary text-secondary-foreground",
  },
  {
    image: "/images/cheesecake.png",
    title: "تشيز كيك",
    subtitle: "نيويورك ستايل كلاسيك",
    badge: "مميز",
    badgeColor: "bg-accent text-accent-foreground",
  },
  {
    image: "/images/cinnamon-rolls.png",
    title: "سينامون رولز",
    subtitle: "طازج من الفرن",
    badge: "شعبي",
    badgeColor: "bg-primary/20 text-primary",
  },
]

export default function ShowcaseSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 bg-muted/40">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-secondary/10 text-secondary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            النجوم الأكثر طلباً
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground text-balance">
            أشهر حلوياتنا
          </h2>
          <p className="text-muted-foreground mt-3 text-lg max-w-md mx-auto leading-relaxed">
            اختار من كولكشن حلوياتنا المميزة والمختارة بعناية
          </p>
        </motion.div>

        {/* Showcase grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {showcaseItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="group relative bg-card rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-2xl hover:shadow-primary/15 transition-all duration-400"
            >
              {/* Badge */}
              <div className={`absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full text-xs font-bold ${item.badgeColor}`}>
                {item.badge}
              </div>

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Info */}
              <div className="p-4 text-right">
                <h3 className="font-bold text-foreground text-lg">{item.title}</h3>
                <p className="text-muted-foreground text-sm mt-1">{item.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <Link
            href="/menu"
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-4 rounded-full text-lg font-bold hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300"
          >
            شوف المنيو كاملاً
            <span className="text-xl">←</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
