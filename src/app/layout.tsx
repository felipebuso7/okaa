import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://oka.eng.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "OKA | Engenharia & Desenvolvimento", template: "%s | OKA" },
  description: "A OKA está nascendo. Acompanhe nossa jornada de aprendizado, engenharia, BIM, tecnologia e desenvolvimento — da ideia à prática.",
  openGraph: {
    title: "OKA Engenharia & Desenvolvimento",
    description: "Engenharia, tecnologia e criatividade. Uma empresa em construção, projeto por projeto.",
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "OKA Engenharia & Desenvolvimento",
    images: [{ url: "/logo-oka-brand.png", width: 1916, height: 821, alt: "OKA Engenharia" }],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon-oka.png", apple: "/favicon-oka.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${display.variable} ${sans.variable} font-sans`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
