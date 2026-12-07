import React from 'react';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { QuickServicesGrid } from './components/QuickServicesGrid';
import { FastagHub } from './components/FastagHub';
import { VehicleServicesHub } from './components/VehicleServicesHub';
import { BusinessSection } from './components/BusinessSection';
import { FeesFaqSupport } from './components/FeesFaqSupport';
import { Footer } from './components/Footer';
import { CustomerPortalModal } from './components/CustomerPortalModal';
import { ReceiptModal } from './components/ReceiptModal';
import { ToastContainer } from './components/ToastContainer';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-[#F5F5F4] text-[#0C0A09]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <QuickServicesGrid />
          <FastagHub />
          <VehicleServicesHub />
          <BusinessSection />
          <FeesFaqSupport />
        </main>
        <Footer />
        <CustomerPortalModal />
        <ReceiptModal />
        <ToastContainer />
      </div>
    </AppProvider>
  );
};

export default App;
