import type { Metadata } from "next";
import "./globals.css";
import { LocaleProvider } from "@/components/LocaleContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Robomec Automation | Turnkey Welding, Cutting & Handling Systems",
  description:
    "Turnkey robotic welding, SAW/MIG/TIG welding automation, I/H beam and LSAW pipe welding, wind tower door fabrication, thermal cutting and material handling systems, engineered and built in Pune, India.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-graphite-900 antialiased">
        <LocaleProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
