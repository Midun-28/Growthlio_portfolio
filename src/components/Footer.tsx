import { useEffect, useState } from "react";
import { Instagram, MessageCircle, Mail, Facebook, Linkedin, Phone, ArrowUp } from "lucide-react";
import logo from "@/assets/growthlio-ds-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <footer className="bg-secondary text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-4 group cursor-pointer" onClick={() => scrollToSection("#hero")}>
              <img
                src={logo}
                alt="Growthlio Digital Service"
                className="w-20 h-20 object-contain group-hover:scale-105 transition-transform duration-300"
              />
              <span className="text-2xl font-bold group-hover:text-primary transition-colors duration-300">Growthlio Digital Service</span>
            </div>
            <p className="text-white/80 text-sm leading-relaxed pr-4">
              Helping Businesses Grow Through Strategy, Content & Digital Marketing.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("#hero")}
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#about")}
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#services")}
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#projects")}
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#contact")}
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Connect With Us</h3>
            <div className="flex gap-4 mb-6">
              <a
                href="https://www.instagram.com/growth_lio/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/918883111773"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/80 hover:text-white transition-all duration-300 group">
                <Mail className="h-5 w-5 text-white/70 group-hover:text-white transition-all duration-300" />
                <a
                  href="mailto:growthlio.team@gmail.com"
                  className="text-sm underline-offset-4 group-hover:underline transition-all duration-300"
                >
                  growthlio.team@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-white/80 hover:text-white transition-all duration-300 group">
                <Phone className="h-5 w-5 text-white/70 group-hover:text-white transition-all duration-300" />
                <a
                  href="tel:+918883111773"
                  className="text-sm underline-offset-4 group-hover:underline transition-all duration-300"
                >
                  +91 8883111773
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/70 text-sm">
            © {currentYear} Growthlio Digital Service – All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>

    {/* Scroll to Top Button */}
    {showScrollTop && (
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-primary text-white shadow-lg hover:bg-primary-dark transition-all hover:scale-110 animate-fade-in"
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-6 w-6 mx-auto" />
      </button>
    )}
    </>
  );
};

export default Footer;
