import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

interface HeroProps {
  onViewMenu: () => void;
  onOrderNow: () => void;
}

export default function Hero({ onViewMenu, onOrderNow }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-ivory-50/95 via-ivory-50/80 to-ivory-50/60 z-10" />
        <img
          src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Delicious food"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-2xl">
          {/* Promo Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-accent-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-lg"
          >
            <Sparkles className="w-4 h-4" />
            Diskon 15% Pemesanan Pertama
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-olive-800 leading-tight mb-4"
          >
            Nikmati Hidangan{' '}
            <span className="text-accent-600">Tradisional Favorit</span>{' '}
            dengan Harga Terjangkau
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed"
          >
            Pesan langsung dari meja Anda melalui QR Menu atau lakukan pemesanan online dengan cepat dan mudah. Nikmati pengalaman makan modern di Han's Restaurant.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.button
              onClick={onViewMenu}
              className="btn-primary flex items-center justify-center gap-2 text-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Lihat Menu
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              onClick={onOrderNow}
              className="btn-accent flex items-center justify-center gap-2 text-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Pesan Sekarang
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-olive-200"
          >
            <div>
              <p className="text-3xl font-bold text-olive-700">5000+</p>
              <p className="text-gray-500 text-sm">Pelanggan Puas</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-olive-700">50+</p>
              <p className="text-gray-500 text-sm">Menu Variasi</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-olive-700">3</p>
              <p className="text-gray-500 text-sm">Cabang Kota</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute right-0 bottom-0 w-1/3 h-1/2 hidden lg:block z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-ivory-50" />
      </motion.div>
    </section>
  );
}
