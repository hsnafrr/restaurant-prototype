import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, QrCode, CheckCircle, Clock, CreditCard } from 'lucide-react';
import { Order } from '../types';
import { formatPrice } from '../data';

interface QRISPaymentProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
  onPaymentComplete: () => void;
}

export default function QRISPayment({ isOpen, onClose, order, onPaymentComplete }: QRISPaymentProps) {
  const [isPaying, setIsPaying] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  const handlePayment = () => {
    setIsPaying(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsPaying(false);
      setIsPaid(true);
      setTimeout(() => {
        onPaymentComplete();
      }, 2000);
    }, 2500);
  };

  const handleClose = () => {
    setIsPaying(false);
    setIsPaid(false);
    onClose();
  };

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
            onClick={handleClose}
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
            <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-100">
              <h2 className="font-display font-bold text-xl text-olive-800">
                Pembayaran QRIS
              </h2>
              <button
                onClick={handleClose}
                className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6">
              {/* Order Info */}
              <div className="text-center space-y-4 mb-6">
                <div className="inline-flex items-center gap-2 bg-olive-50 text-olive-700 px-4 py-2 rounded-full text-sm font-medium">
                  <CreditCard className="w-4 h-4" />
                  Nomor Pesanan: {order.orderNumber}
                </div>
                <div className="text-3xl font-bold text-accent-600">
                  {formatPrice(order.total)}
                </div>
              </div>

              {/* QRIS Code */}
              <div className="bg-cream-50 rounded-2xl p-6 mb-6">
                <div className="bg-white p-6 rounded-xl max-w-[240px] mx-auto shadow-inner">
                  {/* Simulated QRIS */}
                  <div className="aspect-square bg-olive-50 rounded-lg flex items-center justify-center relative">
                    {isPaid ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex flex-col items-center"
                      >
                        <CheckCircle className="w-20 h-20 text-green-500" />
                        <p className="text-green-600 font-semibold mt-2">Pembayaran Berhasil!</p>
                      </motion.div>
                    ) : (
                      <>
                        <QrCode className="w-full h-full text-olive-800 p-4" strokeWidth={1.5} />
                        <div className="absolute inset-4 bg-gradient-to-br from-transparent via-white/5 to-transparent" />
                      </>
                    )}
                  </div>
                  <div className="text-center mt-4">
                    <p className="text-sm text-gray-500">Scan untuk membayar</p>
                    <p className="font-bold text-olive-800">HAN'S RESTAURANT</p>
                  </div>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center justify-center gap-2 mb-6">
                <div className={`w-3 h-3 rounded-full ${isPaid ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}`} />
                <span className={`font-medium ${isPaid ? 'text-green-600' : 'text-yellow-600'}`}>
                  {isPaid ? 'Sudah Dibayar' : 'Menunggu Pembayaran'}
                </span>
              </div>

              {/* Payment Button */}
              {!isPaid && (
                <motion.button
                  onClick={handlePayment}
                  disabled={isPaying}
                  className={`w-full btn-primary py-4 flex items-center justify-center gap-2 ${
                    isPaying ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                  whileHover={!isPaying ? { scale: 1.01 } : undefined}
                  whileTap={!isPaying ? { scale: 0.99 } : undefined}
                >
                  {isPaying ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      Memproses Pembayaran...
                    </>
                  ) : (
                    <>
                      <Clock className="w-5 h-5" />
                      Lanjutkan Pembayaran
                    </>
                  )}
                </motion.button>
              )}

              {/* Success Message */}
              {isPaid && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center"
                >
                  <p className="text-gray-600">Mengalihkan ke status pesanan...</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
