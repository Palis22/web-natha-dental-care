import { Heart, Target, Users, Award, TrendingUp, CheckCircle, ArrowRight, Shield, Stethoscope, Star } from "lucide-react";
import Link from "next/link";

const values = [
  {
    icon: Award,
    title: "Profesional",
    description: "Dokter bersertifikat dengan pengalaman luas",
    color: "from-teal-400 to-teal-600",
  },
  {
    icon: Heart,
    title: "Peduli",
    description: "Mengutamakan kenyamanan pasien",
    color: "from-cyan-400 to-cyan-600",
  },
  {
    icon: Shield,
    title: "Aman",
    description: "Standar sterilisasi tinggi",
    color: "from-emerald-400 to-emerald-600",
  },
  {
    icon: Users,
    title: "Ramah",
    description: "Pelayanan hangat dan komunikatif",
    color: "from-teal-400 to-cyan-600",
  },
];

const milestones = [
  { year: "2026", title: "Berdiri", desc: "Natha Dental Care didirikan di Jepara" },
  { year: "2026", title: "Berkembang", desc: "Menambah tim dokter profesional" },
  { year: "2026", title: "Rating 4.9", desc: "85+ ulasan positif di Google" },
  { year: "Now", title: "Terus Melayani", desc: "Siap melayani sepenuh hati" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-500"></div>
        
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"></div>
        
        <div className="container-custom relative z-10 pt-32 pb-20">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Heart className="w-4 h-4" />
              <span className="text-sm font-medium">Natha Dental Care</span>
            </div>
            
            <h1 className="heading-1 mb-6">
              Tentang <span className="text-teal-200">Kami</span>
            </h1>
            
            <p className="text-lg text-teal-100 max-w-2xl mx-auto">
              Klinik gigi terpercaya di Jepara yang siap melayani sepenuh hati
            </p>
          </div>
        </div>
        
        <div className="wave-divider">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-teal-600 font-semibold mb-4 block">CERITA KAMI</span>
                <h2 className="heading-2 mb-6">
                  Klinik Gigi <span className="text-gradient">Terpercaya</span> di Jepara
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Natha Dental Care hadir untuk memberikan pelayanan kesehatan gigi terbaik bagi masyarakat Jepara dan sekitarnya. Kami percaya bahwa senyum sehat adalah hak setiap orang.
                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Dengan tim dokter gigi profesional dari universitas ternama dan peralatan modern, kami berkomitmen memberikan perawatan gigi yang aman, nyaman, dan berkualitas dengan harga terjangkau.
                </p>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1,2,3,4,5].map((i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" />
                      ))}
                    </div>
                    <span className="font-bold text-gray-800">4.9</span>
                  </div>
                  <span className="text-gray-500">85+ ulasan di Google</span>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-teal-100 to-cyan-100 rounded-3xl p-12 flex items-center justify-center min-h-[400px]">
                  <Stethoscope className="w-48 h-48 text-teal-500/50" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center">
                      <Heart className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-gray-800">Siap Melayani</p>
                      <p className="text-gray-500">Sepenuh Hati</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Vision */}
              <div className="bg-white rounded-3xl p-10 shadow-sm hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Visi</h3>
                <p className="text-gray-600 leading-relaxed">
                  Menjadi klinik gigi pilihan utama masyarakat Jepara yang dikenal karena pelayanan berkualitas, profesional, dan mengutamakan kenyamanan pasien.
                </p>
              </div>

              {/* Mission */}
              <div className="bg-white rounded-3xl p-10 shadow-sm hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Misi</h3>
                <ul className="text-gray-600 space-y-3">
                  {[
                    "Memberikan pelayanan kesehatan gigi terbaik",
                    "Menggunakan peralatan modern dan steril",
                    "Menyediakan harga yang terjangkau",
                    "Menciptakan pengalaman perawatan yang nyaman",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-teal-600 font-semibold mb-4 block">NILAI-NILAI KAMI</span>
            <h2 className="heading-2 mb-6">
              Komitmen untuk <span className="text-gradient">Kesehatan Gigi</span> Anda
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-bold text-gray-800 text-xl mb-2">{value.title}</h3>
                <p className="text-gray-500">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-teal-600 font-semibold mb-4 block">PERJALANAN KAMI</span>
            <h2 className="heading-2 mb-6">
              Terus <span className="text-gradient">Berkembang</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {milestones.map((item, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-sm">{item.year}</span>
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-500 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl"></div>
        
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Siap Merawat Gigi Anda
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Booking konsultasi sekarang dan rasakan pelayanan terbaik dari tim kami
          </p>
          <a
            href="https://wa.me/6285185085800?text=Halo%20Natha%20Dental%20Care%2C%20saya%20ingin%20booking%20konsultasi"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-white inline-flex items-center gap-2"
          >
            Booking via WhatsApp
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </>
  );
}
