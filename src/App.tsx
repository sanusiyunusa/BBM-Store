import React, { useState, useEffect } from 'react';
import { Product, CartItem, CategoryId } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductCatalog } from './components/ProductCatalog';
import { SpecialDeals } from './components/SpecialDeals';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CustomerCareModal } from './components/CustomerCareModal';
import { AboutSection } from './components/AboutSection';
import { StoreLocationMap } from './components/StoreLocationMap';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

export default function App() {
  // State
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('bbm_mart_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isCustomerCareOpen, setIsCustomerCareOpen] = useState(false);
  const [customerCareTab, setCustomerCareTab] = useState<'hotline' | 'greet' | 'inquiry' | 'assistant'>('hotline');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Checkout flow state
  const [checkoutDeliveryZone, setCheckoutDeliveryZone] = useState('rantya');
  const [checkoutDiscount, setCheckoutDiscount] = useState(0);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('bbm_mart_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to save cart state', e);
    }
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Cart Handlers
  const handleAddToCart = (product: Product, qty: number = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += qty;
        return updated;
      }
      return [...prev, { product, quantity: qty }];
    });
    showToast(`Added ${qty}x ${product.name} to cart!`);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item removed from cart.');
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Navigation & Category triggers
  const handleSelectCategory = (catId: CategoryId) => {
    setSelectedCategory(catId);
    setActiveTab('catalog');
    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Greet user trigger
  const handleTriggerGreet = () => {
    setCustomerCareTab('greet');
    setIsCustomerCareOpen(true);
    showToast('Good morning, Yunusa! Welcome to BBM Supermart in Rantya Jos!');
  };

  const handleOpenCustomerCare = (tab: 'hotline' | 'greet' | 'inquiry' | 'assistant' = 'hotline') => {
    setCustomerCareTab(tab);
    setIsCustomerCareOpen(true);
  };

  const handleProceedToCheckout = (deliveryZone: string, discount: number) => {
    setCheckoutDeliveryZone(deliveryZone);
    setCheckoutDiscount(discount);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const cartTotalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col selection:bg-emerald-200 selection:text-emerald-900">
      
      {/* Navigation */}
      <Navbar
        cartItemCount={cartTotalItemCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCustomerCare={() => handleOpenCustomerCare('hotline')}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onTriggerGreet={handleTriggerGreet}
      />

      {/* Main Content Body */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <Hero
              onShopNow={() => {
                setActiveTab('catalog');
                window.scrollTo({ top: 400, behavior: 'smooth' });
              }}
              onOpenCustomerCare={() => handleOpenCustomerCare('hotline')}
              onTriggerGreet={handleTriggerGreet}
            />

            <CategoryGrid onSelectCategory={handleSelectCategory} />

            <SpecialDeals
              onAddToCart={(prod) => handleAddToCart(prod, 1)}
              onOpenCatalog={() => setActiveTab('catalog')}
            />

            <ProductCatalog
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onAddToCart={(prod) => handleAddToCart(prod, 1)}
              onQuickView={(prod) => setQuickViewProduct(prod)}
            />

            <AboutSection />

            <StoreLocationMap />
          </>
        )}

        {activeTab === 'catalog' && (
          <div className="pt-4">
            <ProductCatalog
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onAddToCart={(prod) => handleAddToCart(prod, 1)}
              onQuickView={(prod) => setQuickViewProduct(prod)}
            />
          </div>
        )}

        {activeTab === 'deals' && (
          <div className="py-8">
            <SpecialDeals
              onAddToCart={(prod) => handleAddToCart(prod, 1)}
              onOpenCatalog={() => setActiveTab('catalog')}
            />
          </div>
        )}

        {activeTab === 'about' && (
          <div className="py-8">
            <AboutSection />
          </div>
        )}

        {activeTab === 'location' && (
          <div className="py-8">
            <StoreLocationMap />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenCustomerCare={() => handleOpenCustomerCare('hotline')}
      />

      {/* Quick View Modal */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product, qty) => handleAddToCart(product, qty)}
      />

      {/* Cart Slide-Over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        deliveryZone={checkoutDeliveryZone}
        discountAmount={checkoutDiscount}
        onClearCart={handleClearCart}
      />

      {/* Customer Care Modal */}
      <CustomerCareModal
        isOpen={isCustomerCareOpen}
        onClose={() => setIsCustomerCareOpen(false)}
        initialTab={customerCareTab}
      />

      {/* Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

    </div>
  );
}
