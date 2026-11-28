import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Natha Dental Care - Klinik Gigi Terpercaya",
  description: "Klinik gigi modern dengan dokter berpengalaman. Layanan lengkap: pembersihan karang gigi, tambal gigi, cabut gigi, behel, veneer, implan gigi.",
};

export default function DentalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
