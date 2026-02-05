import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { CustomCursor } from '@/components/CustomCursor'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'VISUALL | L\'agence qui fusionne Pixel & Prompt',
  description:
    'Nous ne créons pas seulement des images. Nous entraînons votre futur visuel. Une synergie unique entre direction artistique humaine et puissance générative.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}
