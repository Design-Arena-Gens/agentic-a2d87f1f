import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'أنماط القيادة الإدارية | Management Leadership Styles',
  description: 'دليل شامل لأنماط القيادة الإدارية | Comprehensive guide to management leadership styles',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
