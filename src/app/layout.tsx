import type { Metadata } from "next";
import { Amiri, Dancing_Script, Playfair_Display, Poppins } from "next/font/google";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ToastProvider } from "@/components/Toast";
import "./globals.css";

const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["500", "600", "700", "800"] });
const dancing = Dancing_Script({ variable: "--font-dancing", subsets: ["latin"], weight: ["500", "700"] });
const amiri = Amiri({ variable: "--font-amiri", subsets: ["arabic"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: { default: "StringArt — Handmade String Art, Crafted with Love", template: "%s | StringArt" },
  description:
    "Handmade string art from Bangladesh. Shop hearts, nature, quotes, initials and custom string art pieces — beautiful, creative and personalised.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable} ${dancing.variable} ${amiri.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <ToastProvider>
          <TopBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
