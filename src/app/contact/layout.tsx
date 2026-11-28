import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hubungi Kami - Pals Company",
  description: "Hubungi Pals Company untuk pertanyaan, kerjasama, atau informasi tentang Natha Dental Care dan Pals Souvenir Classic.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
