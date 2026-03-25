// src/app/layout.jsx

import "./globals.css"
import { Inter } from "next/font/google"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "POSHIK - Pet Social Media & Services",
  description:
    "Pet Social Media & Services Platform connecting pet owners, vets & shops.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className + " bg-background text-foreground"}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}