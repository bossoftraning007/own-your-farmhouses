import React, { useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { Hero } from './components/features/Hero';
import { Properties } from './components/features/Properties';
import { GalleryLightbox } from './components/features/GalleryLightbox';
import { Amenities } from './components/features/Amenities';
import { LocationSection } from './components/features/LocationSection';
import { LegalDocSection } from './components/features/LegalDocSection';
import { ContactForm } from './components/features/ContactForm';
import { MarketingPosters } from './components/features/MarketingPosters';
import { ShareablePoster } from './components/features/ShareablePoster';
import { Footer } from './components/common/Footer';
import { FloatingActions } from './components/common/FloatingActions';
import { BookSiteVisitModal } from './components/features/BookSiteVisitModal';
import { EmiCalculatorModal } from './components/features/EmiCalculatorModal';
import { AdminLeadsModal } from './components/features/AdminLeadsModal';
import { Toast } from './components/common/Toast';

export function App() {
  const [isBookVisitOpen, setIsBookVisitOpen] = useState(false);
  const [isEmiOpen, setIsEmiOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 selection:bg-gold-500 selection:text-navy-950 font-sans">
      
      {/* Fixed Navbar */}
      <Navbar onOpenBookVisit={() => setIsBookVisitOpen(true)} />

      {/* Main Content Sections */}
      <main>
        <Hero
          onOpenBookVisit={() => setIsBookVisitOpen(true)}
          onOpenEmi={() => setIsEmiOpen(true)}
        />

        <Properties
          onOpenBookVisit={() => setIsBookVisitOpen(true)}
          onOpenEmi={() => setIsEmiOpen(true)}
        />

        <GalleryLightbox />

        <Amenities />

        <LocationSection />

        <LegalDocSection />

        <ContactForm onShowToast={showToast} />

        <MarketingPosters onShowToast={showToast} />

        <ShareablePoster onShowToast={showToast} />
      </main>

      {/* Footer */}
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Sticky Floating Quick Action Buttons */}
      <FloatingActions onOpenBookVisit={() => setIsBookVisitOpen(true)} />

      {/* Modals & Dialogs */}
      <BookSiteVisitModal
        isOpen={isBookVisitOpen}
        onClose={() => setIsBookVisitOpen(false)}
        onShowToast={showToast}
      />

      <EmiCalculatorModal
        isOpen={isEmiOpen}
        onClose={() => setIsEmiOpen(false)}
      />

      <AdminLeadsModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onShowToast={showToast}
      />

      {/* Toast Notification Banner */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

    </div>
  );
}

export default App;
