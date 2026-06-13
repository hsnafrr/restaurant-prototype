import { motion } from 'framer-motion';
import { MapPin, Clock, Phone } from 'lucide-react';
import { branches } from '../data';

export default function BranchesSection() {
  return (
    <section id="branches" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block bg-accent-500 text-white px-4 py-1 rounded-full text-sm font-medium mb-4"
          >
            Lokasi Kami
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-bold text-olive-800 mb-4"
          >
            Cabang Han's Restaurant
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Kunjungi cabang terdekat kami di kota-kota besar Indonesia
          </motion.p>
        </div>

        {/* Branch Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {branches.map((branch, index) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="bg-cream-50 rounded-2xl overflow-hidden shadow-soft hover:shadow-soft-lg transition-shadow"
            >
              {/* Map Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-olive-100 to-olive-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center mx-auto mb-2">
                      <MapPin className="w-6 h-6 text-olive-600" />
                    </div>
                    <p className="text-olive-700 font-medium text-sm">{branch.city}</p>
                  </div>
                </div>
                {/* Decorative Map Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 200">
                  <path
                    d="M50 150 Q100 100 150 120 T250 100 T350 150"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-olive-600"
                  />
                  <path
                    d="M0 100 Q50 50 100 80 T200 60 T300 80 T400 50"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    className="text-olive-600"
                  />
                </svg>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-display font-semibold text-lg text-olive-800 mb-3">
                  {branch.name}
                </h3>

                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-olive-500 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-600 text-sm">{branch.address}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-olive-500 flex-shrink-0" />
                    <p className="text-gray-600 text-sm">{branch.phone}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-olive-500 flex-shrink-0" />
                    <p className="text-gray-600 text-sm">{branch.hours}</p>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-4 bg-white hover:bg-olive-50 text-olive-700 font-medium py-2.5 rounded-xl border border-olive-200 transition-colors text-sm"
                >
                  Lihat Peta
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
