import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Utensils, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  onNavigate: (section: string) => void;
}

export default function Header({ cartItemCount, onCartClick, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', section: 'home' },
    { label: 'Menu', section: 'menu' },
    { label: 'Order Online', section: 'order' },
    { label: 'Reservation', section: 'reservation' },
    { label: 'Branches', section: 'branches' },
    { label: 'Contact', section: 'contact' },
  ];

  const scrollToSection = (section: string) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
    onNavigate(section);
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => scrollToSection('home')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-10 h-10 bg-olive-600 rounded-xl flex items-center justify-center">
              <Utensils className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className={`font-display font-bold text-xl md:text-2xl ${isScrolled ? 'text-olive-800' : 'text-olive-700'}`}>
                Han's
              </h1>
              <p className={`text-xs -mt-1 ${isScrolled ? 'text-olive-600' : 'text-olive-500'}`}>Restaurant</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <motion.button
                key={item.section}
                onClick={() => scrollToSection(item.section)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isScrolled
                    ? 'text-gray-700 hover:text-olive-600 hover:bg-olive-50'
                    : 'text-olive-700 hover:text-olive-800 hover:bg-white/50'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Cart Button */}
            <motion.button
              onClick={onCartClick}
              className={`relative p-2 md:p-3 rounded-xl transition-colors ${
                isScrolled
                  ? 'bg-olive-50 hover:bg-olive-100 text-olive-700'
                  : 'bg-white/80 hover:bg-white text-olive-700'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingBag className="w-5 h-5" />
              <AnimatePresence>
                {cartItemCount > 0 && (
                  <motion.span
                    key="cart-badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-accent-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
                  >
                    {cartItemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Order Now Button - Desktop */}
            <motion.button
              className="hidden md:flex btn-accent text-sm"
              onClick={() => scrollToSection('menu')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Order Now
            </motion.button>

            {/* Book a Table Button - Desktop */}
            <motion.button
              className="hidden lg:flex btn-primary text-sm"
              onClick={() => scrollToSection('reservation')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Book a Table
            </motion.button>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-xl ${
                isScrolled
                  ? 'bg-olive-50 hover:bg-olive-100 text-olive-700'
                  : 'bg-white/80 hover:bg-white text-olive-700'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-soft"
          >
            <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <motion.button
                  key={item.section}
                  onClick={() => scrollToSection(item.section)}
                  className="block w-full text-left px-4 py-3 rounded-xl text-gray-700 hover:text-olive-600 hover:bg-olive-50 font-medium transition-colors"
                  whileHover={{ x: 4 }}
                >
                  {item.label}
                </motion.button>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t border-gray-100 mt-4">
                <button
                  onClick={() => scrollToSection('menu')}
                  className="btn-accent text-center"
                >
                  Order Now
                </button>
                <button
                  onClick={() => scrollToSection('reservation')}
                  className="btn-primary text-center"
                >
                  Book a Table
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
