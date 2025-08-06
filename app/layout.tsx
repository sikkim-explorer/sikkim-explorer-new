import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import './globals.css'
import { Archivo } from 'next/font/google'

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['300', '600', '800'],
  variable: '--font-archivo',
})

export const metadata: Metadata = {
  title: "Sikkim Explorer | Sikkim Tours | Sikkim Travel Agency",
  description: "Sikkim Explorer Travels offers the best Sikkim + Darjeeling tours and travel packages.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <Navbar />
        {children}  
        <Footer />
      </body>
    </html>
  );
}
