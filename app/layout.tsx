import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dhruva & Prakhar Wedding Invitation',
  description: 'Join us in celebrating the wedding of Dhruva Patel and Prakhar Patel',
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
