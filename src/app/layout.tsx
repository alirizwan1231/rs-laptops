import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import ChatBot from "@/components/ChatBot";
import { CartProvider } from "@/components/cart";

const interDisplay = Inter({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "RS Laptops — New & Used Laptops in Lahore | 2,146 Products Live",
  description:
    "New & used laptops, genuine parts and accessories at RS Laptops, Hafeez Center Lahore. Bench-tested, 30-day check warranty, delivery across Pakistan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${interDisplay.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('nn-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans">
        <CartProvider>
          <Header />
          <main className="pb-[76px] lg:pb-0">{children}</main>
          <Footer />
          <MobileBar />
          <ChatBot />
        </CartProvider>
      </body>
    </html>
  );
}
