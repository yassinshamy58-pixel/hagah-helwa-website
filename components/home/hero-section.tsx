"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

const floatingElements = [
  { emoji: "🍰", x: "8%", y: "20%", delay: 0, size: "text-3xl" },
  { emoji: "🍫", x: "90%", y: "15%", delay: 0.5, size: "text-2xl" },
  { emoji: "✨", x: "15%", y: "70%", delay: 1, size: "text-xl" },
  { emoji: "🧁", x: "85%", y: "65%", delay: 1.5, size: "text-3xl" },
  { emoji: "✨", x: "50%", y: "85%", delay: 0.8, size: "text-sm" },
  { emoji: "🍓", x: "75%", y: "40%", delay: 2, size: "text-2xl" },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-background scroll-smoth
    ">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="background"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/80" />
      </div>

      {/* Floating dessert emojis */}
      {floatingElements.map((el, i) => (
        <motion.div
          key={i}
          className={`absolute z-10 ${el.size} select-none pointer-events-none`}
          style={{ left: el.x, top: el.y }}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: [0.4, 0.9, 0.4],
            y: [0, -16, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4 + i * 0.5,
            delay: el.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {el.emoji}
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-20 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-2">
        {/* Badge */}
        
        {/* Main Headline */}
        <div className="text-6xl mb-8"></div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-6 leading-tight"
        >
          حلّي يومك
          <br />
          <span className="text-primary relative">
            بحاجة حلوة
            <motion.span
              className="absolute -bottom-2 left-0 right-0 h-1 bg-primary/40 rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
            />
          </span>
        </motion.h1>

        {/* Emoji decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-4xl mb-6"
        >
          🍰
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="text-muted-foreground text-lg sm:text-xl leading-relaxed max-w-xl mx-auto mb-10"
        >
          في حاجة حلوة بنقدملك أحلى الحلويات والمشروبات بطعم يخليك ترجع تاني كل مرة.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/menu"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-bold hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300"
          >
            شوف المنيو
          </Link>
          <a
            href="https://wa.me/201006190025"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-secondary text-secondary-foreground px-8 py-4 rounded-full text-lg font-bold hover:bg-secondary/90 hover:shadow-xl hover:shadow-secondary/30 hover:-translate-y-1 transition-all duration-300"
          >
            اطلب الآن
          </a>
        </motion.div>
      </div>

      {/* Hero Dessert Image */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="relative z-20 mt-16 w-full max-w-3xl mx-auto px-4"
      >
        <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 border border-border">
          <Image
            src="/images/hero-dessert.png"
            alt="أحلى الحلويات من حاجة حلوة"
            width={900}
            height={500}
            className="w-full object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-muted-foreground text-xs">اسحب للأسفل</span>
        <motion.div
          className="w-5 h-8 border-2 border-primary/40 rounded-full flex items-start justify-center p-1"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div
            className="w-1.5 h-1.5 bg-primary rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
