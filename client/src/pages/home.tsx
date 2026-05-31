import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Mail, MapPin, CheckCircle2, ArrowRight, MessageCircle, CircuitBoard, Truck, ShieldCheck, Factory } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

// Assets
import heroBg from "@assets/generated_images/modern_logistics_distribution_center_background.png";
import assemblyImg from "@assets/generated_images/precision_electronics_soldering_assembly.png";
import prrLogo from "@assets/PRR_Logo_-_JPEG_(3)_1780249587909.png";
import astralLogo from "@assets/logo_(2)_1780249587908.png";
import suryaLogo from "@assets/344210385_1180692595942677_245268143443127123_n_1780249587907.jpg";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for navbar
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      setIsScrolled(window.scrollY > 20);
    });
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-md py-3" : "bg-transparent py-5"}`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={prrLogo} alt="PRR Venture Logo" className="h-16 w-auto rounded-sm bg-white p-1" />
            <span className={`text-xl md:text-2xl font-bold font-heading tracking-tight ${isScrolled ? "text-slate-900" : "text-white"}`}>
              PRR Venture
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {["About", "Brands", "Services", "Contact"].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm font-medium hover:text-primary transition-colors ${isScrolled ? "text-slate-600" : "text-white/90 hover:text-white"}`}
              >
                {item}
              </button>
            ))}
            <Button 
              onClick={() => scrollToSection("contact")}
              className={`${isScrolled ? "" : "bg-white text-primary hover:bg-white/90 border-transparent"}`}
            >
              Partner With Us
            </Button>
          </div>

          {/* Mobile Nav */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className={isScrolled ? "text-slate-900" : "text-white"}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 mt-10">
                {["About", "Brands", "Services", "Contact"].map((item) => (
                  <button 
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-lg font-medium text-left text-slate-900 hover:text-primary"
                  >
                    {item}
                  </button>
                ))}
                <Button onClick={() => scrollToSection("contact")} className="w-full">
                  Partner With Us
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Logistics Warehouse" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40" />
        </div>

        <div className="container relative z-10 px-4 md:px-6 pt-20">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={fadeIn}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-100 text-sm mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Premier Distribution Partner
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-white leading-tight mb-6">
              Delivering More Than <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Materials</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-xl leading-relaxed">
              We connect world-class manufacturers with the market. Your trusted authorized distributor for Astral Adhesives and Surya Roshni.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={() => scrollToSection("brands")} className="bg-primary hover:bg-blue-600 text-white px-8 h-12 text-base">
                Explore Brands
              </Button>
              <Button size="lg" variant="outline" onClick={() => scrollToSection("services")} className="bg-white/5 hover:bg-white/10 text-white border-white/20 h-12 text-base backdrop-blur-sm">
                Our Services
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Brands Section */}
      <section id="brands" className="py-20 bg-slate-50">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4">Trusted Brand Partners</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We are proud to be authorized distributors for some of the most respected names in the industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all group flex flex-col items-center text-center"
            >
              <div className="h-24 mb-6 flex items-center justify-center">
                <img src={astralLogo} alt="Astral Adhesives" className="h-full object-contain group-hover:scale-105 transition-transform" />
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">Astral Adhesives</h3>
              <p className="text-slate-600 leading-relaxed">Leading adhesive solutions for construction and industrial use.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all group flex flex-col items-center text-center"
            >
              <div className="h-28 mb-4 flex items-center justify-center">
                <img src={suryaLogo} alt="Surya Roshni" className="h-full object-contain group-hover:scale-105 transition-transform" />
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">Surya Roshni</h3>
              <p className="text-slate-600 leading-relaxed">Lighting solutions and steel pipes known for durability and innovation.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Brief */}
      <section id="about" className="py-20 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-6">
                Efficiency, Reliability, Trustworthiness
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                At PRR Venture Private Limited, we are more than just a link in the supply chain—we are a growing distribution enterprise. Based in the Thane region, we operate with a strong understanding of regional markets, retail networks, and evolving supply chain needs.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {["750+ Retail Outlets", "Wide Product Range", "Timely Delivery", "Dedicated Support"].map((feat, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="font-medium text-slate-800">{feat}</span>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="border-primary text-primary hover:bg-blue-50">
                Download Company Profile
              </Button>
            </div>
            <div className="md:w-1/2 relative">
              <div className="absolute inset-0 bg-blue-600/5 rounded-2xl transform rotate-3" />
              <div className="relative bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-lg">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                    <div className="text-4xl font-bold text-primary mb-2">750+</div>
                    <div className="text-sm text-slate-500">Retail Partners</div>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                    <div className="text-4xl font-bold text-primary mb-2">100%</div>
                    <div className="text-sm text-slate-500">Original Products</div>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-sm text-center col-span-2">
                    <div className="text-4xl font-bold text-primary mb-2">Thane</div>
                    <div className="text-sm text-slate-500">Region Coverage</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Work Section (The Middle Section) */}
      <section id="services" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 blur-3xl rounded-full translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-accent/5 blur-3xl rounded-full -translate-x-1/2" />

        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative group">
              <div className="absolute inset-0 bg-accent rounded-2xl transform translate-x-2 translate-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <img 
                src={assemblyImg} 
                alt="Precision Soldering and Assembly" 
                className="relative rounded-2xl shadow-2xl border border-white/10 w-full object-cover aspect-video lg:aspect-square"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur p-4 rounded-xl border border-white/10">
                <div className="flex items-center gap-3">
                  <CircuitBoard className="text-accent w-8 h-8" />
                  <div>
                    <div className="font-bold text-white">Precision Engineering</div>
                    <div className="text-xs text-slate-400">High-quality component assembly</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent text-sm mb-6">
                <Factory className="w-4 h-4" />
                <span>OEM Services Division</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 leading-tight">
                Assembly & Soldering <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white">Job Work Services</span>
              </h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Beyond distribution, we provide specialized job-work services for OEMs. Our division is equipped for precision soldering, electro-mechanical assembly, and component-level processing.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Precision Soldering", desc: "Skilled operators for small parts and assemblies." },
                  { title: "Electro-Mechanical Assembly", desc: "End-to-end support for terminals, housings, and subcomponents." },
                  { title: "Quality-Assured Workflow", desc: "Multi-stage QC checkpoints and defect-free output." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1 bg-blue-500/20 p-2 rounded-lg h-fit">
                      <CheckCircle2 className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Button onClick={() => scrollToSection("contact")} className="bg-accent hover:bg-amber-600 text-slate-900 font-bold px-8">
                  Discuss Your Requirements
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-50">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4">Why Partner With Us?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We operate with the mindset of a growth partner—not just a distributor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: "Efficient Logistics", desc: "Prompt and reliable service across our distribution territory." },
              { icon: ShieldCheck, title: "Transparent Process", desc: "Clear communication channels with principals and retailers." },
              { icon: Factory, title: "Scalable Operations", desc: "Process-driven workflows to support multiple product categories." },
              { icon: CheckCircle2, title: "Market Agility", desc: "Quick decision-making and high service responsiveness." }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all text-center">
                <div className="w-12 h-12 bg-blue-50 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer id="contact" className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="container px-4 md:px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-2 text-white mb-6">
                <img src={prrLogo} alt="PRR Venture Logo" className="h-10 w-auto rounded-sm bg-white p-1" />
                <span className="text-xl font-bold font-heading">PRR Venture</span>
              </div>
              <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                A growing distribution enterprise built on the pillars of efficiency, reliability, and trustworthiness.
              </p>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6">Contact Info</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <a href="https://maps.app.goo.gl/kpBHUcCYYMHnfVtY6" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    Thane Region,<br/>Maharashtra, India
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <a href="mailto:info@prrventure.com" className="hover:text-white transition-colors">info@prrventure.com</a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <a href="tel:+918850202721" className="hover:text-white transition-colors">+91 88502 02721</a>
                </li>
              </ul>
              
              <div className="mt-6 rounded-lg overflow-hidden h-48 w-full border border-slate-700 bg-slate-800">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.4237190333333!2d73.01018511490272!3d19.17668618703058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7bf7b75249a5b%3A0xc622616f7435f3b7!2sPRR%20Venture%20Private%20Limited!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="PRR Venture Location"
                ></iframe>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3 text-sm">
                <li><button onClick={() => scrollToSection("about")} className="hover:text-white transition-colors">About Us</button></li>
                <li><button onClick={() => scrollToSection("brands")} className="hover:text-white transition-colors">Our Brands</button></li>
                <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors">Job Work Services</button></li>
                <li><button onClick={() => scrollToSection("contact")} className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6">Business Hours</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between">
                  <span>Monday - Saturday</span>
                  <span className="text-white">9:00 AM - 7:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-white">Closed</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} PRR Venture Private Limited. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/918850202721" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center group"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute right-full mr-3 bg-white text-slate-900 px-3 py-1 rounded-lg text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with us
        </span>
      </a>
    </div>
  );
}
