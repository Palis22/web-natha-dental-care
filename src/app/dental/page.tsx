"use client";

import { 
  Heart, Clock, Phone, MapPin, Star, CheckCircle, Calendar, MessageCircle,
  Smile, Shield, Award, Stethoscope, Sparkles, Users, ArrowRight
} from "lucide-react";
import Link from "next/link";

// Data Dokter
const doctors = [
  {
    id: 1,
    name: "drg. Silma Vanessa Syauqilla",
    specialty: "Dokter Gigi Umum",
    experience: "3 tahun pengalaman",
    education: "Institut Bhakti Wiyata Kediri",
    image: "S",
    schedule: ["Rabu - Jumat: 11:00 - 15:00", "(dengan perjanjian)"],
    color: "from-teal-400 to-teal-600",
  },
  {
    id: 2,
    name: "drg. Tabitha Rahardjanti",
    specialty: "Dokter Gigi Umum",
    experience: "1 tahun pengalaman",
    education: "Institut Bhakti Wiyata Kediri",
    image: "T",
    schedule: ["Minggu - Selasa: 15:00 - 20:00"],
    color: "from-cyan-400 to-cyan-600",
  },
  {
    id: 3,
    name: "drg. Riza",
    specialty: "Dokter Gigi Umum",
    experience: "1 tahun pengalaman",
    education: "Universitas Gadjah Mada",
    image: "R",
    schedule: ["Jumat - Sabtu: 15:00 - 20:00"],
    color: "from-emerald-400 to-emerald-600",
  },
];

// Data Layanan
const services = [
  {
    icon: Smile,
    name: "Pembersihan Karang Gigi",
    description: "Scaling dan polishing profesional untuk membersihkan plak dan karang gigi serta menjaga kesehatan gusi",
    price: "Rp 180.000 - 250.000",
    duration: "30-45 menit",
    color: "from-teal-400 to-teal-600",
  },
  {
    icon: Shield,
    name: "Tambal Gigi",
    description: "Penambalan gigi berlubang dengan bahan composite berkualitas yang kuat dan tampak alami",
    price: "Rp 100.000 - 500.000",
    duration: "30-60 menit",
    color: "from-cyan-400 to-cyan-600",
  },
  {
    icon: Stethoscope,
    name: "Cabut Gigi",
    description: "Pencabutan gigi dengan teknik modern dan anestesi lokal yang aman serta minim rasa sakit",
    price: null,
    duration: "30-45 menit",
    color: "from-emerald-400 to-emerald-600",
  },
  {
    icon: Heart,
    name: "Perawatan Saluran Akar",
    description: "Root canal treatment untuk menyelamatkan gigi terinfeksi dan mempertahankan gigi asli",
    price: null,
    duration: "60-90 menit",
    color: "from-teal-400 to-cyan-600",
  },
  {
    icon: Sparkles,
    name: "Bleaching Gigi",
    description: "Pemutihan gigi profesional untuk senyum lebih cerah dan meningkatkan rasa percaya diri",
    price: null,
    duration: "60 menit",
    color: "from-cyan-400 to-teal-600",
  },
  {
    icon: Award,
    name: "Pemasangan Behel",
    description: "Kawat gigi untuk merapikan susunan gigi dengan pilihan bracket metal dan ceramic",
    price: null,
    duration: "60-90 menit",
    color: "from-violet-400 to-violet-600",
  },
  {
    icon: Star,
    name: "Veneer Gigi",
    description: "Lapisan tipis untuk mempercantik tampilan gigi depan dan menutupi noda atau celah",
    price: null,
    duration: "60-90 menit",
    color: "from-pink-400 to-pink-600",
  },
  {
    icon: Users,
    name: "Implan Gigi",
    description: "Penggantian gigi yang hilang dengan implan titanium yang tampak seperti gigi asli",
    price: null,
    duration: "90-120 menit",
    color: "from-indigo-400 to-indigo-600",
  },
];

// Jadwal Praktik
const schedule = [
  { day: "Senin", time: "15:00 - 20:00", isOpen: true },
  { day: "Selasa", time: "15:00 - 20:00", isOpen: true },
  { day: "Rabu", time: "Tutup", isOpen: false },
  { day: "Kamis", time: "15:00 - 20:00", isOpen: true },
  { day: "Jumat", time: "15:00 - 20:00", isOpen: true },
  { day: "Sabtu", time: "15:00 - 20:00", isOpen: true },
  { day: "Minggu", time: "15:00 - 20:00", isOpen: true },
];

export default function DentalPage() {
  const whatsappNumber = "6285185085800";
  const whatsappMessage = "Halo Natha Dental Care, saya ingin booking konsultasi";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-500"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"></div>
        
        <div className="container-custom relative z-10 pt-32 pb-20">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Heart className="w-4 h-4" />
              <span className="text-sm font-medium">Natha Dental Care</span>
            </div>
            
            <h1 className="heading-1 mb-6">
              Perawatan Gigi<br />
              <span className="text-teal-200">Profesional & Modern</span>
            </h1>
            
            <p className="text-lg text-teal-100 mb-8 max-w-2xl mx-auto">
              Klinik gigi modern dengan dokter berpengalaman dan peralatan terkini. Wujudkan senyum sehat impian Anda bersama kami.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-white flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Booking via WhatsApp
              </a>
              <a href="#layanan" className="btn-outline flex items-center justify-center gap-2">
                Lihat Layanan
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="wave-divider">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Features Bar */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Star, title: "Dokter Berpengalaman", desc: "Tim profesional" },
              { icon: Shield, title: "100% Steril", desc: "Standar internasional" },
              { icon: Clock, title: "Jadwal Fleksibel", desc: "Buka hingga malam" },
              { icon: Heart, title: "Pelayanan Ramah", desc: "Kenyamanan prioritas" },
            ].map((item, index) => (
              <div key={index} className="text-center group">
                <div className="w-14 h-14 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-teal-500 transition-colors duration-300">
                  <item.icon className="w-7 h-7 text-teal-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-teal-600 font-semibold mb-4 block">LAYANAN KAMI</span>
            <h2 className="heading-2 mb-6">
              Perawatan Gigi <span className="text-gradient">Lengkap</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Berbagai layanan perawatan gigi dengan harga transparan dan hasil terbaik
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="card-service group flex flex-col h-full">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{service.name}</h3>
                <p className="text-gray-500 text-sm mb-4 flex-grow">{service.description}</p>
                <div className="pt-4 border-t border-gray-100 mt-auto">
                  {service.price ? (
                    <p className="text-teal-600 font-bold text-lg">{service.price}</p>
                  ) : (
                    <p className="text-gray-400 text-sm italic">Harga konsultasi</p>
                  )}
                  <p className="text-gray-400 text-sm flex items-center gap-1 mt-1">
                    <Clock className="w-4 h-4" />
                    {service.duration}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section id="dokter" className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-teal-600 font-semibold mb-4 block">TIM DOKTER</span>
            <h2 className="heading-2 mb-6">
              Dokter Gigi <span className="text-gradient">Profesional</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Didukung oleh tim dokter berpengalaman dan bersertifikat
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="card-doctor group">
                <div className={`h-48 bg-gradient-to-br ${doctor.color} flex items-center justify-center relative overflow-hidden`}>
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                    <span className="text-4xl font-bold text-gradient">{doctor.image}</span>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-white text-xs font-medium">{doctor.experience.split(' ')[0]} th</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-1">{doctor.name}</h3>
                  <p className="text-teal-600 font-medium text-sm mb-1">{doctor.specialty}</p>
                  <p className="text-gray-400 text-xs mb-4">{doctor.education}</p>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs font-medium text-gray-500 mb-2">Jadwal Praktik:</p>
                    {doctor.schedule.map((time, idx) => (
                      <p key={idx} className="text-sm text-gray-600">{time}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-teal-600 font-semibold mb-4 block">JADWAL KLINIK</span>
                <h2 className="heading-2 mb-6">
                  Jam <span className="text-gradient">Operasional</span>
                </h2>
                <p className="text-gray-600 mb-8">
                  Kami buka setiap hari kecuali Minggu untuk melayani kebutuhan perawatan gigi Anda dengan jadwal yang fleksibel.
                </p>
                
                <div className="space-y-3">
                  {schedule.map((item, index) => (
                    <div
                      key={index}
                      className={`flex justify-between items-center p-4 rounded-xl transition-all ${
                        item.isOpen 
                          ? "bg-white shadow-sm hover:shadow-md" 
                          : "bg-red-50"
                      }`}
                    >
                      <span className={`font-medium ${item.isOpen ? "text-gray-800" : "text-red-400"}`}>
                        {item.day}
                      </span>
                      <span className={`font-semibold ${item.isOpen ? "text-teal-600" : "text-red-500"}`}>
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-teal-500 to-cyan-500 rounded-3xl p-8 text-white">
                <Calendar className="w-14 h-14 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Booking Sekarang</h3>
                <p className="text-teal-100 mb-6">
                  Hubungi kami via WhatsApp untuk membuat jadwal konsultasi atau perawatan gigi Anda. Tim kami siap membantu 24/7.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-teal-200" />
                    <span>Konsultasi Gratis</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-teal-200" />
                    <span>Respon Cepat</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-teal-200" />
                    <span>Jadwal Fleksibel</span>
                  </li>
                </ul>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-teal-600 px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2 hover:bg-gray-100 transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-teal-600 font-semibold mb-4 block">LOKASI</span>
            <h2 className="heading-2 mb-6">
              Kunjungi <span className="text-gradient">Klinik Kami</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Lokasi strategis dan mudah dijangkau di Jepara, Jawa Tengah
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="bg-gray-100 rounded-3xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.5!2d110.6719647!3d-6.5808567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e711f005b492ac9%3A0x6cf99eb108922b7a!2sNatha%20Dental%20Care!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              ></iframe>
              <div className="p-8 bg-white">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">Alamat</h4>
                      <p className="text-gray-600 text-sm">Jl. Paving Sentral Ukir Patung, Mulyoharjo, Kec. Jepara, Kabupaten Jepara, Jawa Tengah 59431</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">Telepon</h4>
                      <p className="text-gray-600 text-sm">0851-8508-5800</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">Jam Buka</h4>
                      <p className="text-gray-600 text-sm">Setiap hari (kecuali Rabu): 15:00 - 20:00</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-500 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl"></div>
        
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Siap Merawat Gigi Anda?
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Hubungi kami sekarang untuk konsultasi gratis dan dapatkan senyum sehat impian Anda
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-white inline-flex items-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            Booking via WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
