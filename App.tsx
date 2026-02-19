import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Inventory from './components/Inventory';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  const scrollToInventory = () => {
    const inventorySection = document.getElementById('inventory');
    if (inventorySection) {
      inventorySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 font-sans selection:bg-amber-500 selection:text-white">
      <Navbar />
      <main>
        <Hero onScrollToInventory={scrollToInventory} />
        <Inventory />
        <TrustSection />
      </main>
      <Footer />
      
      {/* Floating Elements */}
      <WhatsAppButton />
      <AIChat />
    </div>
  );
};

export default App;