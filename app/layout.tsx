import type { Metadata } from 'next'
import { Alexandria } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sileo'
import './globals.css'

const alexandria = Alexandria({
  subsets: ['arabic', 'latin'],
  variable: '--font-sans-ui',
})

export const metadata: Metadata = {
  title: 'لوحة التحكم - إدارة المعاملات',
  description: 'لوحة تحكم لإدارة العمليات والمعاملات',

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${alexandria.variable} font-sans antialiased`}>
        {children}
        <Toaster position="bottom-right" theme='light' />
        <Analytics />
      </body>
    </html>
  )
}
