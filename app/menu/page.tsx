"use client"

import { useState, useRef } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const WHATSAPP_NUMBER = "201006190025"

function buildWhatsAppLink(productName: string) {
  const message = encodeURIComponent(`السلام عليكم، عاوز أطلب ${productName}`)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
}

const categories = [
  { id: "all", label: "الكل" },
  { id: "molten", label: "مولتن كيك" },
  { id: "cheesecake", label: "تشيز كيك" },
  { id: "waffle", label: "وافل" },
  { id: "pancake", label: "بانكيك" },
  { id: "cinnamon", label: "سينامون رولز" },
  { id: "cakes", label: "كيكات" },
  { id: "drinks", label: "مشروبات" },
]

interface MenuItem {
  id: number
  name: string
  nameEn: string
  description: string
  price: string
  image: string
  category: string
  badge?: string
}

const menuItems: MenuItem[] = [
  // Molten Cake
  {
    id: 1,
    name: "مولتن شوكولاتة",
    nameEn: "Chocolate Molten Cake",
    description: "كيكة شوكولاتة دافئة بقلب سائل وكريمة فانيليا",
    price: "٤٥ جنيه",
    image: "/images/molten-cake.png",
    category: "molten",
    badge: "الأكثر طلباً",
  },
  {
    id: 2,
    name: "مولتن نوتيلا",
    nameEn: "Nutella Molten Cake",
    description: "كيكة نوتيلا لاوا مع تبريش بندق محمص",
    price: "٥٠ جنيه",
    image: "/images/molten-nutella.png",
    category: "molten",
  },
  // Cheesecake
  {
    id: 3,
    name: "تشيز كيك فراولة",
    nameEn: "Strawberry Cheesecake",
    description: "تشيز كيك كريمي مع صوص فراولة طازج",
    price: "٥٥ جنيه",
    image: "/images/cheesecake.png",
    category: "cheesecake",
    badge: "مميز",
  },
  {
    id: 4,
    name: "تشيز كيك لوتس",
    nameEn: "Lotus Cheesecake",
    description: "تشيز كيك بيسكوف مع كراميل لوتس ومقرمشات",
    price: "٦٠ جنيه",
    image: "/images/cheesecake-lotus.png",
    category: "cheesecake",
  },
  // Waffle
  {
    id: 5,
    name: "وافل فراولة وكريمة",
    nameEn: "Strawberry Cream Waffle",
    description: "وافل بلجيكي مقرمش مع فراولة وكريمة شانتيه",
    price: "٥٥ جنيه",
    image: "/images/waffle.png",
    category: "waffle",
  },
  {
    id: 6,
    name: "وافل أوريو",
    nameEn: "Oreo Waffle",
    description: "وافل مع أيس كريم وكسرات أوريو وشوكولاتة",
    price: "٦٠ جنيه",
    image: "/images/waffle-oreo.png",
    category: "waffle",
    badge: "جديد",
  },
  // Pancake
  {
    id: 7,
    name: "بانكيك فلافي",
    nameEn: "Fluffy Pancake Stack",
    description: "تورتة بانكيك جابانيز مع شراب قيقب وفاكهة طازجة",
    price: "٦٥ جنيه",
    image: "/images/pancake.png",
    category: "pancake",
    badge: "شعبي",
  },
  // Cinnamon Rolls
  {
    id: 8,
    name: "سينامون رولز كلاسيك",
    nameEn: "Classic Cinnamon Rolls",
    description: "رولز قرفة طازجة من الفرن مع كريمة الجبن البيضاء",
    price: "٧٠ جنيه",
    image: "/images/cinnamon-rolls.png",
    category: "cinnamon",
    badge: "طازج يومياً",
  },
  // Cakes
  {
    id: 9,
    name: "كيكة الوردة",
    nameEn: "Rose Celebration Cake",
    description: "كيكة متعددة الطبقات بكريمة زبدة وزهور وردية",
    price: "من ٢٥٠ جنيه",
    image: "/images/cake.png",
    category: "cakes",
  },
  // Drinks
  {
    id: 10,
    name: "ميلك شيك فراولة",
    nameEn: "Strawberry Milkshake",
    description: "ملك شيك فراولة طازج مع كريمة وبسكويت",
    price: "٤٥ جنيه",
    image: "/images/drinks.png",
    category: "drinks",
  },
  {
    id: 11,
    name: "هوت شوكولاتة",
    nameEn: "Hot Chocolate",
    description: "شوكولاتة ساخنة غنية مع مارشميلو وكريمة",
    price: "٤٠ جنيه",
    image: "/images/drinks.png",
    category: "drinks",
  },
]

function ProductCard({ item, index }: { item: MenuItem; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-40px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
      whileHover={{ y: -6 }}
      className="group bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/15 transition-all duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden flex-shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {item.badge && (
          <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full">
            {item.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 text-right">
        <h3 className="font-bold text-foreground text-lg leading-tight">{item.name}</h3>
        <p className="text-xs text-muted-foreground mt-0.5 mb-2">{item.nameEn}</p>
        <p className="text-muted-foreground text-sm leading-relaxed flex-1">{item.description}</p>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
          <motion.a
            href={buildWhatsAppLink(item.name)}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="bg-primary text-primary-foreground text-sm font-bold px-4 py-2 rounded-full hover:bg-primary/90 hover:shadow-md hover:shadow-primary/30 transition-all duration-200"
          >
            اطلب على واتساب
          </motion.a>
          <span className="font-extrabold text-secondary text-lg">{item.price}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filtered = activeCategory === "all"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory)

  return (
    <main>
      <Navbar />

      {/* Page Header */}
      <section className="pt-28 pb-12 px-4 sm:px-6 text-center bg-muted/30">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            اختار اللي يعجبك
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground text-balance mb-3">
            المنيو الكامل
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto leading-relaxed">
            كل صنف بيتعمل بحب وعناية عشان يوصلك بأجمل صورة
          </p>
        </motion.div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-16 md:top-20 z-30 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide" dir="rtl">
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                whileTap={{ scale: 0.95 }}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/30"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filtered.map((item, i) => (
                <ProductCard key={item.id} item={item} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-24 text-muted-foreground">
              <p className="text-6xl mb-4">🍽️</p>
              <p className="text-xl font-semibold">مفيش أصناف في الوقت الحالي</p>
            </div>
          )}
        </div>
      </section>

      {/* WhatsApp banner */}
      <section className="py-12 px-4 sm:px-6 bg-secondary">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="text-secondary-foreground/80 text-sm mb-3">محتاج مساعدة في الطلب؟</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-secondary-foreground mb-5">
            كلمنا على واتساب مباشرةً
          </h2>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-bold hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300"
          >
            <span>💬</span>
            <span>تواصل الآن</span>
          </a>
        </motion.div>
      </section>

      <Footer />
    </main>
  )
}
