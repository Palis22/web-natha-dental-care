import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Natha Dental Care - Klinik Gigi Terpercaya",
  description: "Natha Dental Care - Klinik gigi modern dengan dokter berpengalaman. Layanan lengkap: pembersihan gigi, tambal, cabut, behel, veneer, implan. Part of Pals Company.",
  keywords: "klinik gigi, dokter gigi, dental care, jepara, perawatan gigi, behel, veneer, implan gigi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
