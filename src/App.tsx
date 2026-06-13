import { useState, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DigitalMenuSection from './components/DigitalMenuSection';
import MenuSection from './components/MenuSection';
import CartSidebar from './components/CartSidebar';
import CheckoutModal, { CheckoutData } from './components/CheckoutModal';
import QRISPayment from './components/QRISPayment';
import OrderStatus from './components/OrderStatus';
import ReservationSection from './components/ReservationSection';
import BranchesSection from './components/BranchesSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { CartItem, MenuItem, Order } from './types';
import { menuItems, generateOrderNumber } from './data';

function App() {
  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);

  // UI State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isQRISOpen, setIsQRISOpen] = useState(false);
  const [isOrderStatusOpen, setIsOrderStatusOpen] = useState(false);

  // Order State
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  // Cart Actions
  const addToCart = useCallback((item: MenuItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === itemId ? { ...item, quantity } : item
        )
      );
    }
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  }, []);

  // Checkout Actions
  const handleCheckout = useCallback(() => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  }, []);

  const handleCheckoutConfirm = useCallback((data: CheckoutData) => {
    setIsCheckoutOpen(false);
    const order: Order = {
      orderNumber: generateOrderNumber(),
      items: cart,
      customerName: data.customerName,
      phoneNumber: data.phoneNumber,
      tableNumber: data.tableNumber,
      notes: data.notes,
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: 'received',
      createdAt: new Date(),
    };
    setCurrentOrder(order);
    setIsQRISOpen(true);
  }, [cart]);

  const handlePaymentComplete = useCallback(() => {
    setCart([]);
    setIsQRISOpen(false);
    setIsOrderStatusOpen(true);
  }, []);

  const handleBackToHome = useCallback(() => {
    setIsOrderStatusOpen(false);
    setCurrentOrder(null);
    const homeSection = document.getElementById('home');
    if (homeSection) {
      homeSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Navigation
  const handleViewMenu = useCallback(() => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOrderNow = useCallback(() => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleNavigate = useCallback((section: string) => {
    // This is triggered from header navigation
    console.log(`Navigating to: ${section}`);
  }, []);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <Header
        cartItemCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero onViewMenu={handleViewMenu} onOrderNow={handleOrderNow} />

        {/* Digital Menu Section */}
        <DigitalMenuSection />

        {/* Menu Section */}
        <div id="order">
          <MenuSection
            menuItems={menuItems}
            cart={cart}
            onAddToCart={addToCart}
            onUpdateQuantity={updateQuantity}
          />
        </div>

        {/* Reservation Section */}
        <ReservationSection />

        {/* Branches Section */}
        <BranchesSection />

        {/* Testimonials Section */}
        <TestimonialsSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* WhatsApp Button */}
      <WhatsAppButton />

      {/* Cart Sidebar */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onConfirm={handleCheckoutConfirm}
      />

      {/* QRIS Payment */}
      <QRISPayment
        isOpen={isQRISOpen}
        onClose={() => setIsQRISOpen(false)}
        order={currentOrder}
        onPaymentComplete={handlePaymentComplete}
      />

      {/* Order Status */}
      <OrderStatus
        isOpen={isOrderStatusOpen}
        order={currentOrder}
        onBackToHome={handleBackToHome}
      />
    </div>
  );
}

export default App;
