import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CourseCatalog from './components/CourseCatalog';
import PaybackEstimator from './components/PaybackEstimator';
import KitBusinessSection from './components/KitBusinessSection';
import TestimonialsAndContact from './components/TestimonialsAndContact';
import JoinBannerSection from './components/JoinBannerSection';
import FaqSection from './components/FaqSection';
import FooterAndLegal from './components/FooterAndLegal';
import PopupMessage from './components/PopupMessage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF7F4] text-[#1E1A18]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <CourseCatalog />
          <PaybackEstimator />
          <KitBusinessSection />
          <FaqSection />
          <TestimonialsAndContact />
          <JoinBannerSection />
        </main>
        <FooterAndLegal />
        <PopupMessage />
      </div>
    </MotionConfig>
  );
}
