import { motion } from 'framer-motion';
import { Plus, Minus, ShoppingCart } from 'lucide-react';
import { MenuItem, CartItem } from '../types';
import { formatPrice } from '../data';

interface MenuSectionProps {
  menuItems: MenuItem[];
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
}

export default function MenuSection({ menuItems, cart, onAddToCart, onUpdateQuantity }: MenuSectionProps) {
  const getItemQuantity = (itemId: string) => {
    const cartItem = cart.find((item) => item.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block bg-accent-500 text-white px-4 py-1 rounded-full text-sm font-medium mb-4"
          >
            Menu Kami
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-bold text-olive-800 mb-4"
          >
            Hidangan Tradisional Favorit
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Pilih menu kesukaan Anda dan tambahkan ke keranjang
          </motion.p>
        </div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {menuItems.map((item, index) => {
            const quantity = getItemQuantity(item.id);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * index }}
                className="bg-cream-50 rounded-2xl overflow-hidden shadow-soft hover:shadow-soft-lg transition-all duration-300 group"
              >
                {/* Image */}
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {item.category === 'Menu Spesial' && (
                    <span className="absolute top-3 left-3 bg-accent-500 text-white text-xs px-2 py-1 rounded-full">
                      Spesial
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-display font-semibold text-lg text-olive-800">
                      {item.name}
                    </h3>
                    <span className="text-accent-600 font-bold whitespace-nowrap">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Quantity & Add to Cart */}
                  {quantity > 0 ? (
                    <div className="flex items-center justify-between bg-olive-50 rounded-xl p-1">
                      <button
                        onClick={() => onUpdateQuantity(item.id, quantity - 1)}
                        className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-olive-600 hover:bg-olive-100 transition-colors shadow-sm"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-semibold text-olive-700 text-lg">
                        {quantity}
                      </span>
                      <button
                        onClick={() => onAddToCart(item)}
                        className="w-10 h-10 bg-olive-600 rounded-xl flex items-center justify-center text-white hover:bg-olive-700 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <motion.button
                      onClick={() => onAddToCart(item)}
                      className="w-full bg-olive-600 hover:bg-olive-700 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Tambah ke Keranjang
                    </motion.button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
