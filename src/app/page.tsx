import ClassicCutLanding from '@/components/ClassicCutLanding';
import { ServicesSection } from '@/components/ServicesSection'; // New
import { WhyChooseUs } from '@/components/WhyChooseUs';       // New
import { FAQSection } from '@/components/FAQSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#191D2B]">
      
      {/* 1. The Cinematic Scroll Story (Pinned) */}
      <ClassicCutLanding />
      
      {/* 2. The Brand Story (Standard Scroll) */}
      {/* We use relative positioning and a high z-index to ensure these sit ON TOP of any previous elements */}
      <div className="relative z-30 bg-[#191D2B]">
        
        {/* "Who Are We" & Product Deep Dive */}
        <ServicesSection />
        
        {/* "Why Choose Us" Grid */}
        <WhyChooseUs />
        
        {/* FAQ */}
        <FAQSection /> 
        
        {/* Footer */}
        <Footer />
        
      </div>
    </main>
  );
}