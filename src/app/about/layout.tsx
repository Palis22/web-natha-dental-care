import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami - Pals Company",
  description: "Pals Company adalah grup bisnis terpercaya dengan komitmen memberikan layanan terbaik melalui Natha Dental Care dan Pals Souvenir Classic.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
