import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ForFounders } from "@/components/ForFounders";
import { ForFreelancers } from "@/components/ForFreelancers";
import { HowItWorks } from "@/components/HowItWorks";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div id="hero">
        <Hero />
      </div>
      <div id="for-founders">
        <ForFounders />
      </div>
      <div id="for-freelancers">
        <ForFreelancers />
      </div>
      <div id="how-it-works">
        <HowItWorks />
      </div>
      <div id="pricing">
        {/* Pricing section placeholder */}
      </div>
      <div id="about">
        {/* About section placeholder */}
      </div>
      <Footer />
    </div>
  );
};

export default Index;
