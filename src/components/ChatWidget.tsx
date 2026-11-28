"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X, Send, Phone } from "lucide-react";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  options?: string[];
}

const quickReplies = [
  "Jadwal Dokter",
  "Daftar Layanan",
  "Harga Perawatan",
  "Lokasi Klinik",
  "Booking Konsultasi",
];

const botResponses: Record<string, string> = {
  "Jadwal Dokter": "🕐 *Jadwal Praktik Dokter:*\n\n👩‍⚕️ drg. Silma Vanessa Syauqilla\nRabu - Jumat: 11:00 - 15:00\n(dengan perjanjian)\n\n👩‍⚕️ drg. Tabitha Rahardjanti\nMinggu - Selasa: 15:00 - 20:00\n\n👨‍⚕️ drg. Riza\nJumat - Sabtu: 15:00 - 20:00\n\n⭐ Rating 4.9 dari 85+ ulasan Google!",
  
  "Daftar Layanan": "🦷 *Layanan Kami:*\n\n1. Pembersihan Karang Gigi (Scaling)\n2. Tambal Gigi\n3. Cabut Gigi\n4. Perawatan Saluran Akar\n5. Bleaching Gigi\n6. Pemasangan Behel\n7. Veneer Gigi\n8. Implan Gigi\n\nMau tahu harga? Ketik 'Harga Perawatan'",
  
  "Harga Perawatan": "💰 *Harga Layanan:*\n\n• Scaling: Rp 180.000 - 250.000\n• Tambal Gigi: Rp 100.000 - 500.000\n\nUntuk layanan lainnya seperti cabut gigi, behel, veneer, dan implan, silakan konsultasi langsung.\n\n📞 Hubungi: 0851-8508-5800",
  
  "Lokasi Klinik": "📍 *Lokasi Natha Dental Care:*\n\nJl. Paving Sentral Ukir Patung\nMulyoharjo II, Mulyoharjo\nKec. Jepara, Kabupaten Jepara\nJawa Tengah 59431\n\n🕐 Jam Buka:\nSetiap hari 15:00 - 20:00\n(Tutup hari Rabu)\n\n📞 WA: 0851-8508-5800\n\n⭐ Rating 4.9 di Google Maps!",
  
  "Booking Konsultasi": "📅 Untuk booking konsultasi, silakan klik tombol di bawah untuk chat langsung dengan admin kami via WhatsApp.\n\nAdmin akan membantu Anda memilih jadwal yang sesuai! 👇\n\n⭐ Kami sudah dipercaya 85+ pasien dengan rating 4.9!",
};

export default function ChatWidget() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Halo! 👋 Selamat datang di Natha Dental Care.\n\nAda yang bisa kami bantu? Silakan pilih topik di bawah atau ketik pertanyaan Anda:",
      isBot: true,
      options: quickReplies,
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const whatsappNumber = "6285185085800";

  // Fix hydration error
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: text,
      isBot: false,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    setTimeout(() => {
      let botText = "";
      let showOptions = true;

      const matchedReply = Object.keys(botResponses).find(
        (key) => text.toLowerCase().includes(key.toLowerCase())
      );

      if (matchedReply) {
        botText = botResponses[matchedReply];
        if (matchedReply === "Booking Konsultasi") {
          showOptions = false;
        }
      } else {
        botText = "Terima kasih atas pertanyaannya! 😊\n\nUntuk informasi lebih detail, silakan hubungi admin kami langsung via WhatsApp atau pilih salah satu topik di bawah:";
      }

      const botMessage: Message = {
        id: messages.length + 2,
        text: botText,
        isBot: true,
        options: showOptions ? quickReplies : undefined,
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 800);
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  const openWhatsApp = () => {
    const message = "Halo Natha Dental Care, saya ingin booking konsultasi";
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  // Don't render until mounted (fix hydration)
  if (!mounted) return null;

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          isOpen 
            ? "bg-gray-600 hover:bg-gray-700" 
            : "bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600"
        }`}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          <X className="w-7 h-7 text-white" />
        ) : (
          <>
            <MessageCircle className="w-7 h-7 text-white" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-bold">
              1
            </span>
          </>
        )}
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] bg-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 ${
          isOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible translate-y-4"
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-500 to-cyan-500 p-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center">
              <span className="text-2xl font-bold text-teal-500">N</span>
            </div>
            <div className="text-white">
              <h3 className="font-bold text-lg">Natha Dental Care</h3>
              <p className="text-teal-100 text-sm flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                Online - Siap membantu
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div key={message.id}>
              <div
                className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[85%] p-4 rounded-2xl ${
                    message.isBot
                      ? "bg-white shadow-sm rounded-tl-none"
                      : "bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-tr-none"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                </div>
              </div>

              {/* Quick Replies */}
              {message.isBot && message.options && (
                <div className="flex flex-wrap gap-2 mt-3 pl-2">
                  {message.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleQuickReply(option)}
                      className="text-xs bg-white border border-teal-200 text-teal-600 px-3 py-2 rounded-full hover:bg-teal-50 hover:border-teal-500 transition-colors"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}

              {/* WhatsApp Button for Booking */}
              {message.isBot && message.text.includes("chat langsung") && (
                <div className="mt-3 pl-2">
                  <button
                    onClick={openWhatsApp}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-xl font-medium flex items-center gap-2 transition-colors text-sm"
                  >
                    <Phone className="w-4 h-4" />
                    Chat WhatsApp
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
              placeholder="Ketik pesan..."
              className="flex-1 px-4 py-3 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button
              onClick={() => handleSendMessage(inputValue)}
              className="w-12 h-12 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center hover:from-teal-600 hover:to-cyan-600 transition-colors"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-2 text-center">
            Powered by Natha Dental Care
          </p>
        </div>
      </div>
    </>
  );
}
