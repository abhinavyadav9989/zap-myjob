import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ZapMyJob - Interactive Journey',
  description: 'From Job Search Chaos to a Clear, AI-Powered Flow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

