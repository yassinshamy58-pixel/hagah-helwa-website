import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-right">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-end gap-3">
            <span
              className="font-serif italic text-3xl font-bold text-primary"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Haga Helwa
            </span>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed max-w-xs">
              أحلى الحلويات والمشروبات بطعم يخليك ترجع تاني كل مرة.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col items-center gap-3">
            <h3 className="font-bold text-lg mb-1">روابط سريعة</h3>
            <Link href="/" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">
              الرئيسية
            </Link>
            <Link href="/menu" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">
              المنيو
            </Link>
            <Link href="/contact" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">
              تواصل معنا
            </Link>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <h3 className="font-bold text-lg mb-1">تواصل معنا</h3>
            <a
              href="https://wa.me/201006190025"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm flex items-center gap-2"
            >
              <span>واتساب: 201006190025+</span>
            </a>
            <p className="text-secondary-foreground/70 text-sm">
              شبين القناطر، القليوبية، مصر
            </p>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-10 pt-6 text-center text-secondary-foreground/50 text-xs">
          <p>© 2024 حاجة حلوة — Haga Helwa. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}
