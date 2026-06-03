"use client"

import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
<div>
  TEST
</div>
const contactCards = [
  {
    icon: "💬",
    title: "واتساب",
    value: "+201006190025",
    description: "تواصل معنا واطلب مباشرةً في أي وقت",
    action: {
      label: "ابدأ محادثة",
      href: "https://wa.me/201006190025",
    },
    bg: "bg-green-50",
    border: "border-green-200",
    iconBg: "bg-green-100",
  },
  {
    icon: "📍",
    title: "عنواننا",
    value: "شبين القناطر",
    description: "القليوبية، مصر",
    action: {
      label: "افتح الخريطة",
      href: "https://maps.google.com/?q=Shibin+El+Qanater,+Qalyubia,+Egypt",
    },
    bg: "bg-pink-50",
    border: "border-pink-200",
    iconBg: "bg-pink-100",
  },
  {
    icon: "🕐",
    title: "ساعات العمل",
    value: "١٢ ظهراً – ١٢ منتصف الليل",
    description: "متاحين كل أيام الأسبوع",
    action: null,
    bg: "bg-amber-50",
    border: "border-amber-200",
    iconBg: "bg-amber-100",
  },
]

const faqs = [
  {
    q: "هل بتوصلوا؟",
    a: "أيوه! بنوصل في شبين القناطر والمناطق المجاورة. تواصل معنا على واتساب لتأكيد العنوان.",
  },
  {
    q: "قد إيه وقت الطلب؟",
    a: "الطلبات العادية بتاخد من ٣٠ لـ٦٠ دقيقة حسب الطلب والموقع.",
  },
  {
    q: "ممكن أطلب مناسبات وأعياد ميلاد؟",
    a: "طبعاً! عندنا كيكات مناسبات مخصصة. تواصل معنا مبكراً عشان نعمل لك أجمل تجربة.",
  },
  {
    q: "هل الأصناف متاحة كل يوم؟",
    a: "معظم الأصناف متاحة يومياً، بس في أصناف محدودة. أفضل تتأكد على واتساب.",
  },
]

export default function ContactPage() {
  return (
    <main>
      <Navbar />
<div className="text-center text-3xl mt-10">
  🧁 كاب كيك هنا قريب
</div>
      {/* Header */}
      <section className="pt-28 pb-16 px-4 sm:px-6 text-center bg-muted/30">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            نحن هنا لخدمتك
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground text-balance mb-3">
            تواصل معنا
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto leading-relaxed">
            عندك أي سؤال أو عاوز تطلب؟ كلمنا في أي وقت وهنرد عليك فوراً.
          </p>
        </motion.div>
      </section>

      {/* Contact Cards */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className={`${card.bg} ${card.border} border rounded-2xl p-6 text-center flex flex-col items-center gap-3 shadow-sm hover:shadow-lg transition-all duration-300`}
            >
              <div className={`${card.iconBg} w-16 h-16 rounded-full flex items-center justify-center text-3xl`}>
                {card.icon}
              </div>
              <h3 className="font-bold text-foreground text-lg">{card.title}</h3>
              <p className="font-semibold text-foreground/80">{card.value}</p>
              <p className="text-muted-foreground text-sm">{card.description}</p>
              {card.action && (
                <a
                  href={card.action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-bold hover:bg-primary/90 hover:shadow-md hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200"
                >
                  {card.action.label}
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Big WhatsApp CTA */}
      <section className="py-16 px-4 sm:px-6 bg-secondary">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div
            className="text-6xl mb-6 inline-block"
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
          >
            💬
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary-foreground mb-4 text-balance">
            أسهل طريقة للتواصل؟
            <br />
            <span className="text-primary">واتساب!</span>
          </h2>
          <p className="text-secondary-foreground/70 text-lg leading-relaxed mb-8 max-w-md mx-auto">
            اضغط الزرار وكلمنا مباشرةً — هنرد عليك في أسرع وقت وهنساعدك تختار أحلى طلب.
          </p>
          <motion.a
            href="https://wa.me/201006190025"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-4 rounded-full text-xl font-extrabold hover:bg-primary/90 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300"
          >
            <span>كلمنا على واتساب</span>
            <span className="text-2xl">→</span>
          </motion.a>
          <p className="text-secondary-foreground/50 text-sm mt-4">+201006190025</p>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 sm:px-6 bg-background">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <span className="inline-block bg-secondary/10 text-secondary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              أسئلة شائعة
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground text-balance">
              أكتر أسئلة بتتسأل
            </h2>
          </motion.div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-5 text-right hover:border-primary/40 hover:shadow-sm transition-all duration-200"
              >
                <h3 className="font-bold text-foreground mb-2 flex items-center justify-end gap-2">
                  <span>{faq.q}</span>
                  <span className="text-primary text-lg">؟</span>
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
