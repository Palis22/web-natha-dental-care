import Link from "next/link";
import { Phone, MapPin, Instagram, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* CTA Section */}
      <div className="bg-gradient-to-r from-teal-500 to-cyan-500">
        <div className="container-custom py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-2">
                Siap untuk Senyum Sempurna?
              </h3>
              <p className="text-teal-100 text-lg">
                Booking konsultasi gratis dengan dokter gigi kami sekarang
              </p>
            </div>
            <a
              href="https://wa.me/6285185085800?text=Halo%20Natha%20Dental%20Care%2C%20saya%20ingin%20booking%20konsultasi"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white whitespace-nowrap"
            >
              Booking Sekarang
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                <span className="text-2xl font-bold text-white">N</span>
              </div>
              <div>
                <span className="text-xl font-bold">Natha Dental</span>
                <span className="block text-xs text-teal-400">Care</span>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Klinik gigi modern di Jepara dengan perawatan profesional untuk senyum terbaik Anda.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/nathadentalcare"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-500 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Layanan</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/dental#layanan" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Pembersihan Gigi
                </Link>
              </li>
              <li>
                <Link href="/dental#layanan" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Tambal Gigi
                </Link>
              </li>
              <li>
                <Link href="/dental#layanan" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Pemasangan Behel
                </Link>
              </li>
              <li>
                <Link href="/dental#layanan" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Bleaching
                </Link>
              </li>
              <li>
                <Link href="/dental#layanan" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Veneer
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-bold mb-6">Navigasi</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/dental#dokter" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Tim Dokter
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-400 flex-shrink-0 mt-1" />
                <span className="text-gray-400">
                  Jl. Paving Sentral Ukir Patung<br />
                  Mulyoharjo, Jepara 59431
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-400 flex-shrink-0" />
                <span className="text-gray-400">0851-8508-5800</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-teal-400 flex-shrink-0" />
                <span className="text-gray-400">Setiap hari (kecuali Rabu): 15:00 - 20:00</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Natha Dental Care. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-gray-500 hover:text-gray-300 text-sm">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-500 hover:text-gray-300 text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
