import type { Metadata } from 'next'
import { Cairo, Playfair_Display } from 'next/font/google'
import './globals.css'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700', '800'],
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'حاجة حلوة | Haga Helwa',
  description: 'في حاجة حلوة بنقدملك أحلى الحلويات والمشروبات بطعم يخليك ترجع تاني كل مرة.',
  keywords: ['dessert', 'حلويات', 'Haga Helwa', 'حاجة حلوة', 'Shibin El Qanater'],
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
