# Pals Company Website

Website bisnis untuk **Pals Company** dengan dua sub-bisnis:
- 🦷 **Natha Dental Care** - Klinik Gigi
- 🎁 **Pals Souvenir Classic** - Souvenir & Merchandise

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Fitur

### Pals Company (Halaman Utama)
- Profil perusahaan
- Overview unit bisnis
- Statistik perusahaan

### Natha Dental Care
- ✅ Profil dokter gigi
- ✅ Daftar layanan dengan harga
- ✅ Jadwal praktik
- ✅ Booking via WhatsApp
- ✅ Lokasi klinik

### Pals Souvenir Classic
- ✅ Katalog produk dengan harga
- ✅ Informasi stok
- ✅ Filter kategori & pencarian
- ✅ Sorting (harga, nama, stok)
- ✅ Order via WhatsApp

### Halaman Lainnya
- Tentang Kami
- Hubungi Kami (Form kontak)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Struktur Project

```
src/
├── app/
│   ├── page.tsx          # Halaman utama Pals Company
│   ├── layout.tsx        # Root layout
│   ├── globals.css       # Global styles
│   ├── dental/           # Natha Dental Care
│   │   ├── page.tsx
│   │   └── layout.tsx
│   ├── souvenir/         # Pals Souvenir Classic
│   │   ├── page.tsx
│   │   └── layout.tsx
│   ├── about/            # Tentang Kami
│   │   ├── page.tsx
│   │   └── layout.tsx
│   └── contact/          # Hubungi Kami
│       ├── page.tsx
│       └── layout.tsx
└── components/
    ├── Navbar.tsx        # Navigation bar
    └── Footer.tsx        # Footer
```

## Customization

### Mengubah Nomor WhatsApp
Cari dan ganti nomor WhatsApp di file berikut:
- `src/app/dental/page.tsx`
- `src/app/souvenir/page.tsx`
- `src/app/contact/page.tsx`
- `src/components/Footer.tsx`

### Mengubah Warna
Edit file `tailwind.config.ts` untuk mengubah warna tema:
- `dental` - Warna untuk Natha Dental Care (cyan)
- `souvenir` - Warna untuk Pals Souvenir Classic (violet)
- `primary` - Warna utama Pals Company (blue)

### Menambah Produk Souvenir
Edit array `products` di `src/app/souvenir/page.tsx`

### Menambah Layanan Dental
Edit array `services` di `src/app/dental/page.tsx`

## Deployment

Website ini bisa di-deploy ke:
- [Vercel](https://vercel.com) (Recommended)
- [Netlify](https://netlify.com)
- [Railway](https://railway.app)

## License

© 2024 Pals Company. All rights reserved.
