import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const handleClick = () => {
    // WhatsApp number from the requirements
    const phoneNumber = '6289620928296';
    const message = encodeURIComponent('Halo, saya ingin bertanya tentang Han\'s Restaurant.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <motion.button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle className="w-7 h-7 text-white fill-white/20" />
      {/* Pulse Animation */}
      <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-50" />
    </motion.button>
  );
}
