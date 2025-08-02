import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Doces Saudáveis da Juju - +50 Receitas que Vendem Rápido",
  description:
    "Transforme frutas simples em doces incríveis e lucrativos! Aprenda com a Juju Confeita receitas saudáveis, lindas e que vendem rápido. Apenas R$17,90!",
  keywords: "receitas saudáveis, doces com frutas, confeitaria saudável, renda extra, doces naturais, Juju Confeita",
  openGraph: {
    title: "Doces Saudáveis da Juju - +50 Receitas que Vendem Rápido",
    description: "Transforme sua paixão por doces saudáveis em renda extra com receitas exclusivas da Juju Confeita",
    type: "website",
  },
  robots: "index, follow",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={poppins.className}>{children}</body>
    </html>
  )
}
