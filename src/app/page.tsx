import Link from "next/link";
import { 
  Heart, Star, Shield, Clock, 
  ArrowRight, CheckCircle, Phone, ChevronRight,
  Smile, Award, Stethoscope
} from "lucide-react";

// Data Layanan
const services = [
  {
    icon: Smile,
    title: "Pembersihan Gigi",
    description: "Scaling dan polishing profesional untuk gigi bersih dan sehat",
    color: "from-teal-400 to-teal-600",
  },
  {
    icon: Shield,
    title: "Tambal Gigi",
    description: "Penambalan dengan material composite terbaik dan tahan lama",
    color: "from-cyan-400 to-cyan-600",
  },
  {
    icon: Star,
    title: "Bleaching",
    description: "Pemutihan gigi untuk senyum lebih cerah dan percaya diri",
    color: "from-emerald-400 to-emerald-600",
  },
  {
    icon: Award,
    title: "Veneer",
    description: "Lapisan tipis untuk tampilan gigi depan yang sempurna",
    color: "from-teal-400 to-cyan-600",
  },
  {
    icon: Stethoscope,
    title: "Perawatan Akar",
    description: "Root canal treatment untuk menyelamatkan gigi berlubang",
    color: "from-cyan-400 to-teal-600",
  },
  {
    icon: Heart,
    title: "Ortodonti",
    description: "Pemasangan behel untuk susunan gigi yang rapi dan indah",
    color: "from-emerald-400 to-teal-600",
  },
];

// Data Statistik
const stats = [
  { number: "4.9", label: "Rating Google" },
  { number: "85+", label: "Ulasan Positif" },
  { number: "⭐⭐⭐⭐⭐", label: "Kepuasan Pasien" },
  { number: "100%", label: "Komitmen Kualitas" },
];

// Data Dokter
const doctors = [
  {
    name: "drg. Silma Vanessa Syauqilla",
    specialty: "Dokter Gigi Umum",
    schedule: "Rabu - Jumat: 11:00 - 15:00",
    image: "S",
  },
  {
    name: "drg. Tabitha Rahardjanti",
    specialty: "Dokter Gigi Umum",
    schedule: "Minggu - Selasa: 15:00 - 20:00",
    image: "T",
  },
  {
    name: "drg. Riza",
    specialty: "Dokter Gigi Umum",
    schedule: "Jumat - Sabtu: 15:00 - 20:00",
    image: "R",
  },
];

// Data Testimonial
const testimonials = [
  {
    name: "Warga Jepara",
    treatment: "Scaling Gigi",
    text: "Tempatnya nyaman, bersih dan alatnya pun lengkap. Dokternya juga baik banget, sangat komunikatif. Pokoknya kalau soal perawatan gigi, serahin aja ke Natha Dental Care!",
    rating: 5,
  },
  {
    name: "Pasien Setia",
    treatment: "Perawatan Gigi",
    text: "Pelayanan ramah dan profesional. Dokternya sabar menjelaskan kondisi gigi dan treatment yang diperlukan. Recommended banget!",
    rating: 5,
  },
  {
    name: "Pelanggan Puas",
    treatment: "Konsultasi",
    text: "Klinik gigi terbaik di Jepara! Harga terjangkau, pelayanan memuaskan. Pasti balik lagi untuk perawatan rutin.",
    rating: 5,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-500"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-teal-300/10 rounded-full blur-2xl floating"></div>
        
        {/* Content */}
        <div className="container-custom relative z-10 pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <Star className="w-4 h-4 text-yellow-300" fill="currentColor" />
                <span className="text-sm font-medium">Klinik Gigi Terpercaya di Jepara</span>
              </div>
              
              <h1 className="heading-1 mb-6">
                Senyum Sehat<br />
                <span className="text-teal-200">Tanpa Ragu</span>
              </h1>
              
              <p className="text-lg text-teal-100 mb-8 leading-relaxed max-w-lg">
                Natha Dental Care hadir untuk memberikan perawatan gigi terbaik dengan teknologi modern dan dokter berpengalaman. Wujudkan senyum impian Anda bersama kami.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/6285185085800?text=Halo%20Natha%20Dental%20Care%2C%20saya%20ingin%20booking%20konsultasi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-white flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Booking Sekarang
                </a>
                <Link href="/dental#layanan" className="btn-outline flex items-center justify-center gap-2">
                  Lihat Layanan
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
              
              {/* Trust Badges */}
              <div className="flex items-center gap-6 mt-12">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white flex items-center justify-center text-sm font-semibold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    {[1,2,3,4,5].map((i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-300" fill="currentColor" />
                    ))}
                    <span className="ml-2 font-bold">4.9</span>
                  </div>
                  <p className="text-teal-100 text-sm">85+ ulasan di Google</p>
                </div>
              </div>
            </div>
            
            {/* Hero Image / Illustration */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative">
                <div className="w-96 h-96 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <div className="w-72 h-72 bg-white/20 rounded-full flex items-center justify-center">
                    <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center shadow-2xl">
                      <Smile className="w-24 h-24 text-teal-500" />
                    </div>
                  </div>
                </div>
                
                {/* Floating Cards */}
                <div className="absolute -left-10 top-1/4 bg-white rounded-2xl p-4 shadow-xl floating" style={{ animationDelay: '0.5s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                      <Shield className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">100%</p>
                      <p className="text-sm text-gray-500">Aman & Steril</p>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -right-5 bottom-1/4 bg-white rounded-2xl p-4 shadow-xl floating" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">
                      <Award className="w-6 h-6 text-cyan-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">Pro</p>
                      <p className="text-sm text-gray-500">Bersertifikat</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Wave Divider */}
        <div className="wave-divider">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white relative -mt-1">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-600">{stat.label}</p>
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
              Perawatan Gigi <span className="text-gradient">Komprehensif</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Kami menyediakan berbagai layanan perawatan gigi dengan teknologi terkini dan dokter berpengalaman untuk kesehatan gigi optimal Anda.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card-service group">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="heading-3 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <Link 
                  href="/dental#layanan" 
                  className="inline-flex items-center text-teal-600 font-semibold hover:text-teal-700 group"
                >
                  Selengkapnya
                  <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/dental" className="btn-primary inline-flex items-center gap-2">
              Lihat Semua Layanan
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-teal-600 font-semibold mb-4 block">MENGAPA KAMI?</span>
              <h2 className="heading-2 mb-6">
                Klinik Gigi <span className="text-gradient">Terpercaya</span> Pilihan Keluarga
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Natha Dental Care berkomitmen memberikan pelayanan terbaik dengan mengutamakan kenyamanan dan keamanan pasien.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Dokter Bersertifikat", desc: "Tim dokter profesional dengan sertifikasi dan pengalaman luas" },
                  { title: "Teknologi Modern", desc: "Peralatan dental terkini untuk hasil perawatan optimal" },
                  { title: "Lingkungan Steril", desc: "Standar kebersihan dan sterilisasi tinggi untuk keamanan" },
                  { title: "Pelayanan Ramah", desc: "Tim yang hangat dan caring untuk kenyamanan Anda" },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">{item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-teal-500 to-cyan-500 rounded-3xl p-1">
                <div className="bg-gray-900 rounded-3xl overflow-hidden">
                  <video 
                    className="w-full h-[500px] object-cover"
                    autoPlay 
                    muted 
                    loop 
                    playsInline
                  >
                    <source src="/videos/Profil Klinik.mp4" type="video/mp4" />
                    Browser Anda tidak mendukung video.
                  </video>
                </div>
              </div>
              
              {/* Stats Card */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">Siap Melayani</p>
                    <p className="text-xs text-gray-600">Sepenuh Hati</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section id="dokter" className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-teal-600 font-semibold mb-4 block">TIM DOKTER</span>
            <h2 className="heading-2 mb-6">
              Dokter <span className="text-gradient">Profesional</span> Kami
            </h2>
            <p className="text-gray-600 text-lg">
              Didukung oleh tim dokter gigi berpengalaman dan bersertifikat yang siap memberikan perawatan terbaik.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => (
              <div key={index} className="card-doctor">
                <div className="h-64 bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center">
                  <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center">
                    <span className="text-5xl font-bold text-gradient">{doctor.image}</span>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{doctor.name}</h3>
                  <p className="text-teal-600 font-medium mb-2">{doctor.specialty}</p>
                  <p className="text-gray-500 text-sm">{doctor.schedule}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/dental#dokter" className="btn-primary inline-flex items-center gap-2">
              Lihat Semua Dokter
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-teal-600 font-semibold mb-4 block">TESTIMONI</span>
            <h2 className="heading-2 mb-6">
              Apa Kata <span className="text-gradient">Pasien</span> Kami
            </h2>
            <p className="text-gray-600 text-lg">
              Kepuasan pasien adalah prioritas utama kami. Simak pengalaman mereka setelah perawatan di Natha Dental Care.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-3xl p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">{testimonial.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.treatment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-500 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl"></div>
        
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Siap untuk Senyum yang Lebih Sehat?
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Jangan tunda perawatan gigi Anda. Booking konsultasi gratis sekarang dan dapatkan penawaran spesial untuk pasien baru.
          </p>
          <a
            href="https://wa.me/6285185085800?text=Halo%20Natha%20Dental%20Care%2C%20saya%20ingin%20booking%20konsultasi"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-white inline-flex items-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Booking Konsultasi Gratis
          </a>
        </div>
      </section>
    </>
  );
}
