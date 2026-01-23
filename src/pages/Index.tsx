import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProductsSection from "@/components/ProductsSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AnimatedSection animation="fade-in-up" threshold={0.2}>
          <AboutSection />
        </AnimatedSection>
        <AnimatedSection animation="fade-in-up" threshold={0.2}>
          <ProductsSection />
        </AnimatedSection>
        <AnimatedSection animation="fade-in-up" threshold={0.2}>
          <ServicesSection />
        </AnimatedSection>
        <AnimatedSection animation="fade-in-up" threshold={0.2}>
          <WhyChooseUsSection />
        </AnimatedSection>
        <AnimatedSection animation="fade-in-up" threshold={0.2}>
          <ContactSection />
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
