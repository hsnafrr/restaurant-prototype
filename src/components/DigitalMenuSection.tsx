import { motion } from 'framer-motion';
import { Smartphone, QrCode, Clock, CheckCircle } from 'lucide-react';

export default function DigitalMenuSection() {
  const features = [
    {
      icon: Smartphone,
      title: 'Digital Menu',
      description: 'Akses menu lengkap dengan deskripsi dan harga langsung dari smartphone Anda.'
    },
    {
      icon: QrCode,
      title: 'QR Menu',
      description: 'Scan QR Code di meja untuk langsung memesan tanpa menunggu pelayan.'
    },
    {
      icon: Clock,
      title: 'Praktis & Cepat',
      description: 'Pemesanan langsung diproses tanpa antrian, hemat waktu makan Anda.'
    },
    {
      icon: CheckCircle,
      title: 'Tanpa Kontak',
      description: 'Transaksi higienis dengan pembayaran digital QRIS.'
    }
  ];

  return (
    <section id="digital-menu" className="py-20 bg-gradient-to-br from-olive-50 to-ivory-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block bg-olive-600 text-white px-4 py-1 rounded-full text-sm font-medium mb-4"
          >
            Teknologi Modern
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-bold text-olive-800 mb-4"
          >
            Digital Menu & QR Menu
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Nikmati kemudahan memesan langsung dari smartphone Anda. Scan QR Code di setiap meja dan pesan kapan saja tanpa menunggu.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            {/* Phone Frame */}
            <div className="relative w-64 sm:w-72">
              <div className="bg-gray-900 rounded-[40px] p-3 shadow-2xl">
                <div className="bg-white rounded-[32px] overflow-hidden">
                  {/* Status Bar */}
                  <div className="bg-olive-600 px-4 py-2 flex justify-between items-center">
                    <span className="text-white text-xs">09:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-2 bg-white rounded-sm" />
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  </div>
                  {/* App Content */}
                  <div className="bg-cream-100 p-4 aspect-[9/16]">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-olive-800 font-bold text-sm">Han's Restaurant</div>
                      <div className="w-6 h-6 bg-olive-600 rounded-lg" />
                    </div>
                    {/* Menu Items */}
                    <div className="space-y-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white rounded-xl p-2 flex gap-2 shadow-soft">
                          <div className="w-12 h-12 bg-cream-300 rounded-lg" />
                          <div className="flex-1">
                            <div className="w-16 h-2 bg-gray-300 rounded mb-1" />
                            <div className="w-12 h-2 bg-accent-400 rounded" />
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Order Button */}
                    <div className="mt-4 bg-olive-600 rounded-xl py-2 text-white text-center text-sm font-medium">
                      Pesan Sekarang
                    </div>
                  </div>
                </div>
              </div>
              {/* Notch */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-20 h-6 bg-gray-900 rounded-full" />
            </div>

            {/* QR Code Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -right-4 sm:-right-8 bottom-20 bg-white p-4 rounded-2xl shadow-xl"
            >
              <div className="bg-olive-50 p-3 rounded-xl">
                <QrCode className="w-20 h-20 text-olive-700" strokeWidth={1.5} />
              </div>
              <p className="text-center text-xs text-gray-500 mt-2">Scan untuk pesan</p>
            </motion.div>
          </motion.div>

          {/* Right - Features */}
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * (index + 1) }}
                className="bg-white p-6 rounded-2xl shadow-soft hover:shadow-soft-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-olive-100 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-olive-600" />
                </div>
                <h3 className="font-display font-semibold text-lg text-olive-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
