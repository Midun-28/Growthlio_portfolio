import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Copy, Check, MessageCircle, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const SERVICE_OPTIONS = [
  "Social Media",
  "Content & Reels",
  "Influencers",
  "Performance Ads",
  "Website & SEO",
  "Ad & Drone Shoots",
];

const WHATSAPP_NUMBER = "918883111773";
const CONTACT_EMAIL = "growthlio.team@gmail.com";
const CONTACT_PHONE = "+91 8883111773";

const ContactFormSection = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      toast.success(`${field === "email" ? "Email" : "Phone number"} copied to clipboard`);
      setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedBusiness = businessName.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      toast.error("Please enter your name.");
      return;
    }

    if (!trimmedPhone) {
      toast.error("Please enter your phone or WhatsApp number.");
      return;
    }

    const lines = [
      "Hi Growthlio! I would like to discuss a project.",
      "",
      `*Name:* ${trimmedName}`,
      `*Phone / WhatsApp:* ${trimmedPhone}`,
    ];

    if (trimmedBusiness) {
      lines.push(`*Business Name:* ${trimmedBusiness}`);
    }

    if (selectedServices.length > 0) {
      lines.push(`*Services Needed:* ${selectedServices.join(", ")}`);
    }

    if (trimmedMessage) {
      lines.push(`*Message:* ${trimmedMessage}`);
    }

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your project details!");

    setName("");
    setPhone("");
    setBusinessName("");
    setSelectedServices([]);
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 md:scroll-mt-20 py-20 md:py-32 bg-gradient-hero relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start max-w-5xl mx-auto">
          {/* Left Column: Intro & Direct Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-1 w-10 rounded-full bg-white" />
                <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-white/90">
                  Get In Touch
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-tight mb-6">
                Let&apos;s Start{" "}
                <span className="text-white/90 block sm:inline lg:block">
                  Your Project
                </span>
              </h2>

              <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-md">
                Ready to elevate your digital presence? Share your brand details
                with us and our creative team will get back to you with a
                tailored growth plan.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4 pt-2">
              {/* Email Card */}
              <div className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-5 shadow-lg hover:bg-white/15 hover:border-white/35 transition-all duration-300 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-white/15 text-white flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-secondary transition-colors duration-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-wider uppercase text-white/70 mb-0.5">
                      Email Us
                    </p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-sm sm:text-base font-semibold text-white hover:text-white/85 transition-colors truncate block"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy(CONTACT_EMAIL, "email")}
                  className="shrink-0 rounded-xl border-white/30 bg-white/10 text-white hover:bg-white hover:text-secondary hover:border-white gap-1.5"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </Button>
              </div>

              {/* Phone / WhatsApp Card */}
              <div className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-5 shadow-lg hover:bg-white/15 hover:border-white/35 transition-all duration-300 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-white/15 text-white flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-secondary transition-colors duration-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-wider uppercase text-white/70 mb-0.5">
                      Call / WhatsApp
                    </p>
                    <a
                      href={`tel:${CONTACT_PHONE.replace(/\s+/g, "")}`}
                      className="text-sm sm:text-base font-semibold text-white hover:text-white/85 transition-colors truncate block"
                    >
                      {CONTACT_PHONE}
                    </a>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy(CONTACT_PHONE, "phone")}
                  className="shrink-0 rounded-xl border-white/30 bg-white/10 text-white hover:bg-white hover:text-secondary hover:border-white gap-1.5"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="relative bg-card rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
              {/* Top brand gradient accent */}
              <div className="h-1.5 w-full bg-gradient-primary" />

              <form onSubmit={handleSubmit} className="p-6 sm:p-8 lg:p-10 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-secondary">
                    Send us a message
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Fill out the details below and continue directly on WhatsApp.
                  </p>
                </div>

                {/* Name & Phone Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name" className="text-secondary font-medium">
                      Your name <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Priya Raman"
                      className="h-11 rounded-xl bg-background/60 border-border focus-visible:ring-primary"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-phone" className="text-secondary font-medium">
                      Phone / WhatsApp <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98xxx xxxxx"
                      className="h-11 rounded-xl bg-background/60 border-border focus-visible:ring-primary"
                      required
                    />
                  </div>
                </div>

                {/* Business Name */}
                <div className="space-y-2">
                  <Label htmlFor="contact-business" className="text-secondary font-medium">
                    Business name
                  </Label>
                  <Input
                    id="contact-business"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Your brand or store"
                    className="h-11 rounded-xl bg-background/60 border-border focus-visible:ring-primary"
                  />
                </div>

                {/* Services Chip Selector */}
                <div className="space-y-2.5">
                  <Label className="text-secondary font-medium block">
                    I need help with
                  </Label>
                  <div className="flex flex-wrap gap-2.5">
                    {SERVICE_OPTIONS.map((service) => {
                      const isSelected = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          aria-pressed={isSelected}
                          className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-200 ${
                            isSelected
                              ? "bg-primary text-white border-primary shadow-sm shadow-primary/25"
                              : "bg-background/70 text-secondary/80 border-border hover:border-primary/50 hover:text-primary"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="contact-message" className="text-secondary font-medium">
                    Message
                  </Label>
                  <Textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your brand and goals..."
                    rows={4}
                    className="rounded-xl bg-background/60 border-border focus-visible:ring-primary resize-none"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 rounded-full bg-gradient-primary hover:opacity-95 text-white font-semibold text-base shadow-lg shadow-primary/20 transition-all duration-300 group"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Send Message on WhatsApp
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
