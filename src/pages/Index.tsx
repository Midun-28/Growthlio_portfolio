import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Clients from "@/components/Clients";
import ContactFormSection from "@/components/ContactFormSection";
import Footer from "@/components/Footer";
import SocialSidebar from "@/components/SocialSidebar";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <SocialSidebar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Clients />
      <ContactFormSection />
      <Footer />
    </div>
  );
};

export default Index;
