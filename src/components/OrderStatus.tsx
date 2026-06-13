import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChefHat, UtensilsCrossed, Package, Star, Home } from 'lucide-react';
import type { Order, OrderStatus as OrderStatusType } from '../types';
import { formatPrice } from '../data';

interface OrderStatusProps {
  isOpen: boolean;
  order: Order | null;
  onBackToHome: () => void;
}

const statusSteps: { status: OrderStatusType; label: string; icon: typeof Check }[] = [
  { status: 'received', label: 'Pesanan Diterima', icon: Check },
  { status: 'preparing', label: 'Mempersiapkan', icon: Package },
  { status: 'cooking', label: 'Memasak', icon: ChefHat },
  { status: 'ready', label: 'Siap Disajikan', icon: UtensilsCrossed },
  { status: 'completed', label: 'Selesai', icon: Star },
];

export default function OrderStatus({ isOpen, order, onBackToHome }: OrderStatusProps) {
  const [currentStatusIndex, setCurrentStatusIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (isOpen && order) {
      setCurrentStatusIndex(0);
      setIsComplete(false);

      // Simulate order progress
      const interval = setInterval(() => {
        setCurrentStatusIndex((prev) => {
          if (prev >= statusSteps.length - 1) {
            clearInterval(interval);
            setIsComplete(true);
            return prev;
          }
          return prev + 1;
        });
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [isOpen, order]);

  if (!order) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg bg-white rounded-2xl z-50 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-100 bg-gradient-to-r from-olive-600 to-olive-700 text-white">
              <div>
                <h2 className="font-display font-bold text-xl">Status Pesanan</h2>
                <p className="text-olive-100 text-sm">{order.orderNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-olive-100 text-sm">Total</p>
                <p className="font-bold text-lg">{formatPrice(order.total)}</p>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6">
              {/* Order Info */}
              <div className="bg-cream-50 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Nama</span>
                  <span className="font-medium text-gray-700">{order.customerName}</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-gray-500">Meja</span>
                  <span className="font-medium text-gray-700">{order.tableNumber}</span>
                </div>
                {order.notes && (
                  <div className="mt-2 pt-2 border-t border-cream-200">
                    <p className="text-gray-500 text-sm">Catatan:</p>
                    <p className="text-gray-700 text-sm">{order.notes}</p>
                  </div>
                )}
              </div>

              {/* Order Items */}
              <div className="mb-6">
                <h3 className="font-semibold text-olive-800 mb-3">Item Pesanan</h3>
                <div className="space-y-2">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm bg-gray-50 rounded-lg px-3 py-2">
                      <span className="text-gray-600">{item.name} x{item.quantity}</span>
                      <span className="font-medium text-gray-700">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress Steps */}
              <div className="space-y-4">
                {statusSteps.map((step, index) => {
                  const isCompleted = index < currentStatusIndex;
                  const isCurrent = index === currentStatusIndex;
                  const Icon = step.icon;

                  return (
                    <motion.div
                      key={step.status}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="flex items-center gap-4"
                    >
                      {/* Status Icon */}
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isCompleted
                            ? 'bg-green-500 text-white'
                            : isCurrent
                            ? 'bg-olive-600 text-white animate-pulse'
                            : 'bg-gray-200 text-gray-400'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="w-5 h-5" />
                        ) : (
                          <Icon className="w-5 h-5" />
                        )}
                      </div>

                      {/* Progress Line */}
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-medium transition-colors ${
                              isCompleted || isCurrent ? 'text-olive-800' : 'text-gray-400'
                            }`}
                          >
                            {step.label}
                          </span>
                          {(isCompleted || isCurrent) && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className={`text-xs px-2 py-1 rounded-full ${
                                isCompleted ? 'bg-green-100 text-green-700' : 'bg-olive-100 text-olive-700'
                              }`}
                            >
                              {isCompleted ? 'Selesai' : 'Sedang berlangsung'}
                            </motion.span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Completion Message */}
              <AnimatePresence>
                {isComplete && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 text-center bg-gradient-to-br from-olive-50 to-cream-100 rounded-xl p-6"
                  >
                    <div className="w-16 h-16 bg-olive-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <UtensilsCrossed className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-olive-800 mb-2">
                      Pesanan Anda Siap!
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Silakan ambil pesanan Anda di {order.tableNumber}
                    </p>
                    <motion.button
                      onClick={onBackToHome}
                      className="btn-primary flex items-center justify-center gap-2 mx-auto"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Home className="w-5 h-5" />
                      Kembali ke Beranda
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
