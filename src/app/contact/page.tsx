"use client";

import { useState } from "react";
import { Phone, MapPin, Clock, Send, MessageCircle, Heart, ArrowRight } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Halo Natha Dental Care,\n\nNama: ${formData.name}\nTelepon: ${formData.phone}\nKeperluan: ${formData.subject}\n\nPesan:\n${formData.message}`;
    window.open(`https://wa.me/6285185085800?text=${encodeURIComponent(whatsappMessage)}`, "_blank");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-500"></div>
        
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"></div>
        
        <div className="container-custom relative z-10 pt-32 pb-16">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">Hubungi Kami</span>
            </div>
            
            <h1 className="heading-1 mb-6">
              Ada Pertanyaan? <span className="text-teal-200">Kami Siap Membantu</span>
            </h1>
            
            <p className="text-lg text-teal-100 max-w-2xl mx-auto">
              Tim kami siap menjawab pertanyaan Anda. Jangan ragu untuk menghubungi kami.
            </p>
          </div>
        </div>
        
        <div className="absolute -bottom-1 left-0 right-0 leading-none">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[50px] md:h-[80px] block">
            <path d="M0 80L60 70C120 60 240 40 360 30C480 20 600 20 720 25C840 30 960 40 1080 47.5C1200 55 1320 55 1380 55L1440 55V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div>
                <span className="text-teal-600 font-semibold mb-4 block">KIRIM PESAN</span>
                <h2 className="heading-2 mb-8">
                  Hubungi <span className="text-gradient">Kami</span>
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Nama Lengkap</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      placeholder="Masukkan nama Anda"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">No. Telepon</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      placeholder="08xx xxxx xxxx"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Keperluan</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white transition-all"
                    >
                      <option value="">Pilih keperluan</option>
                      <option value="Booking Konsultasi">Booking Konsultasi</option>
                      <option value="Scaling / Pembersihan Karang Gigi">Scaling / Pembersihan Karang Gigi</option>
                      <option value="Tambal Gigi">Tambal Gigi</option>
                      <option value="Cabut Gigi">Cabut Gigi</option>
                      <option value="Pemasangan Behel">Pemasangan Behel</option>
                      <option value="Bleaching Gigi">Bleaching Gigi</option>
                      <option value="Perawatan Lainnya">Perawatan Lainnya</option>
                      <option value="Pertanyaan Umum">Pertanyaan Umum</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Pesan</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none transition-all"
                      placeholder="Tulis pesan Anda di sini..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full btn-primary flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Kirim via WhatsApp
                  </button>
                </form>
              </div>

              {/* Contact Info */}
              <div>
                <span className="text-teal-600 font-semibold mb-4 block">INFORMASI KONTAK</span>
                <h2 className="heading-2 mb-8">
                  Temukan <span className="text-gradient">Kami</span>
                </h2>
                
                {/* Contact Card */}
                <div className="bg-teal-50 rounded-2xl p-8 border-l-4 border-teal-500">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Heart className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 text-xl mb-4">Natha Dental Care</h3>
                      <div className="space-y-4 text-gray-600">
                        <p className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                          <span>Jl. Paving Sentral Ukir Patung, Mulyoharjo, Kec. Jepara, Kabupaten Jepara, Jawa Tengah 59431</span>
                        </p>
                        <p className="flex items-center gap-3">
                          <Phone className="w-5 h-5 text-teal-500" />
                          <span>0851-8508-5800</span>
                        </p>
                        <p className="flex items-center gap-3">
                          <Clock className="w-5 h-5 text-teal-500" />
                          <span>Setiap hari (kecuali Rabu): 15:00 - 20:00</span>
                        </p>
                      </div>
                      
                      <div className="mt-6 pt-6 border-t border-teal-200">
                        <a
                          href="https://wa.me/6285185085800?text=Halo%20Natha%20Dental%20Care%2C%20saya%20ingin%20booking%20konsultasi"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
                        >
                          <MessageCircle className="w-5 h-5" />
                          Chat WhatsApp
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-xl p-5 text-center">
                    <div className="text-3xl font-bold text-gradient mb-1">4.9</div>
                    <p className="text-gray-500 text-sm">Rating Google</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5 text-center">
                    <div className="text-3xl font-bold text-gradient mb-1">85+</div>
                    <p className="text-gray-500 text-sm">Ulasan Positif</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-teal-600 font-semibold mb-4 block">LOKASI</span>
              <h2 className="heading-2">
                Temukan <span className="text-gradient">Lokasi Kami</span>
              </h2>
            </div>
            
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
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
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
