import type { Metadata, Viewport } from "next";
import { Figtree, Geist_Mono } from "next/font/google";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"], variable: "--font-figtree", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://approdio.com"),
  title: "Approdio · Tú apruebas. Approdio postula por ti.",
  description: "Postula a decenas de vacantes de Colombia en minutos, sin llenar el mismo formulario mil veces. Empieza con 10 postulaciones gratis, sin tarjeta.",
  icons: {
    icon: [{ url: "/brand/favicon.svg", type: "image/svg+xml" }, { url: "/brand/favicon.ico", sizes: "any" }],
    apple: "/brand/apple-touch-icon.png",
  },
  manifest: "/brand/site.webmanifest",
  openGraph: {
    title: "Approdio · Tú apruebas. Approdio postula por ti.",
    description: "Postula a decenas de vacantes de Colombia en minutos. 10 postulaciones gratis, sin tarjeta.",
    url: "https://approdio.com",
    siteName: "Approdio",
    locale: "es_CO",
    type: "website",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Approdio" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#FBF6F0", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO" className={figtree.variable + " " + geistMono.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
