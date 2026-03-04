/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Zap, 
  ShieldCheck, 
  Star, 
  Menu, 
  X, 
  ChevronRight,
  Home,
  Building2,
  Factory,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
      isScrolled ? "bg-white/90 backdrop-blur-md py-3 border-slate-200 shadow-sm" : "bg-transparent py-5 border-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-amber-500 p-1.5 rounded-lg">
            <Zap className="w-6 h-6 text-white fill-white" />
          </div>
          <span className={cn(
            "font-bold text-xl tracking-tight",
            isScrolled ? "text-slate-900" : "text-slate-900 md:text-white"
          )}>
            MN ELECTRICAL
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-amber-500",
                isScrolled ? "text-slate-600" : "text-slate-200"
              )}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:07572272720"
            className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20"
          >
            <Phone className="w-4 h-4" />
            07572 272720
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu className={cn(isScrolled ? "text-slate-900" : "text-slate-900 md:text-white")} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-4 flex flex-col gap-4 md:hidden shadow-xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-600 font-medium py-2 border-b border-slate-50"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="tel:07572272720"
              className="bg-amber-500 text-white px-5 py-3 rounded-xl text-center font-bold flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop" 
          alt="Electrical Work"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">Serving Nottingham & Surrounding Areas</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
            Expert Electrical <br />
            <span className="text-amber-500">Contractors</span> in Nottingham
          </h1>
          
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            Professional, reliable, and detail-oriented electrical services for domestic, 
            commercial, and industrial projects. Serving Arnold, Heanor, and surrounding areas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all group"
            >
              Get a Free Quote
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="tel:07572272720" 
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all"
            >
              <Phone className="w-5 h-5 text-amber-500" />
              07572 272720
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8 border-t border-white/10 pt-8">
            <div className="flex flex-col">
              <span className="text-white font-bold text-2xl">100%</span>
              <span className="text-slate-400 text-xs uppercase tracking-widest">Reliability</span>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-white font-bold text-2xl">Fast</span>
              <span className="text-slate-400 text-xs uppercase tracking-widest">Turnaround</span>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-white font-bold text-2xl">Expert</span>
              <span className="text-slate-400 text-xs uppercase tracking-widest">Workmanship</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Domestic Services",
      description: "From full house rewires to fuse board upgrades and lighting installations. We keep your home safe and modern.",
      icon: <Home className="w-8 h-8" />,
      features: ["House Rewiring", "Fuse Board Upgrades", "Smart Home Setup", "Fault Finding"]
    },
    {
      title: "Commercial Work",
      description: "Reliable electrical solutions for businesses, retail, and offices. Minimizing downtime with efficient service.",
      icon: <Building2 className="w-8 h-8" />,
      features: ["Office Lighting", "Data Cabling", "Maintenance Contracts", "PAT Testing"]
    },
    {
      title: "Industrial Projects",
      description: "Heavy-duty electrical installations and maintenance for factories and warehouses.",
      icon: <Factory className="w-8 h-8" />,
      features: ["Machine Wiring", "Three-Phase Power", "High-Bay Lighting", "Control Panels"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-amber-600 uppercase tracking-[0.2em] mb-4">What We Do</h2>
          <p className="text-4xl font-bold text-slate-900 mb-6">Comprehensive Electrical Solutions</p>
          <p className="text-slate-600 text-lg">
            We provide a wide range of electrical services tailored to meet the specific needs of our clients across Nottinghamshire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all"
            >
              <div className="bg-amber-500/10 w-16 h-16 rounded-2xl flex items-center justify-center text-amber-600 mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">{service.description}</p>
              <ul className="space-y-3">
                {service.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <CheckCircle2 className="w-4 h-4 text-amber-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Ramin F",
      role: "Homeowner",
      date: "3 weeks ago",
      text: "Professional, reliable, and clearly takes real pride in the quality of their work. Communication was spot on, everything was done on time, and the end result was flawless. It’s rare to find contractors this trustworthy and detail-oriented these days. Highly recommended",
      rating: 5
    },
    {
      name: "Amir N",
      role: "Local Guide",
      date: "5 months ago",
      text: "Very impressed with mn electrical contracts from start to finish kept me informed and stuck to their original quote and I am happy with the workmanship impressed with the turn around time in upgrading my new fuse board.",
      rating: 5
    },
    {
      name: "Rona Eftekhari",
      role: "Property Owner",
      date: "a year ago",
      text: "MN-Electrical did an amazing job wiring my entire house! Their team was professional, efficient, and detail-oriented. The customer service was outstanding—always responsive, friendly, and helpful. They made the entire process stress-free and delivered excellent results. Highly recommend them for any electrical work!",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-amber-600 uppercase tracking-[0.2em] mb-4">Testimonials</h2>
            <p className="text-4xl font-bold text-slate-900">What Our Clients Say</p>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <span className="font-bold text-slate-900">5.0 Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative"
            >
              <div className="flex text-amber-500 mb-4">
                {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-slate-700 italic mb-8 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{review.name}</p>
                  <p className="text-xs text-slate-500">{review.role} • {review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-sm font-bold text-amber-500 uppercase tracking-[0.2em] mb-4">Get In Touch</h2>
            <p className="text-4xl font-bold mb-8">Ready to Start Your Project?</p>
            <p className="text-slate-400 mb-12 text-lg">
              Contact us today for a free, no-obligation quote. Our team is ready to help with any electrical requirement, large or small.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-white/5 p-3 rounded-xl text-amber-500">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold mb-1">Call Us</p>
                  <a href="tel:07572272720" className="text-xl font-bold hover:text-amber-500 transition-colors">07572 272720</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/5 p-3 rounded-xl text-amber-500">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold mb-1">Our Location</p>
                  <p className="text-xl font-bold">Helmsdale Cl, Arnold, Nottingham NG5 8DH</p>
                  <p className="text-slate-400">Serving Heanor and surrounding areas</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/5 p-3 rounded-xl text-amber-500">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="w-full">
                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold mb-3 flex items-center justify-between">
                    Working Hours
                    <span className="bg-emerald-500/10 text-emerald-500 text-[10px] px-2 py-0.5 rounded-full border border-emerald-500/20">Open Now</span>
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between border-b border-white/5 pb-1">
                      <span className="text-slate-400">Monday</span>
                      <span className="font-bold">7:30 am – 11:30 pm</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1">
                      <span className="text-slate-400">Tue – Sat</span>
                      <span className="font-bold">7:30 am – 10:30 pm</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Sunday</span>
                      <span className="font-bold">9:00 am – 5:00 pm</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 text-slate-900">
            <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Phone</label>
                  <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all" placeholder="Your Phone Number" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Service Required</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all">
                  <option>Domestic Electrical</option>
                  <option>Commercial Electrical</option>
                  <option>Industrial Electrical</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Message</label>
                <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all" placeholder="Tell us about your project..."></textarea>
              </div>
              <button className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all">
                Request Free Quote
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-500 py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
            <span className="text-white font-bold text-lg tracking-tight">MN ELECTRICAL CONTRACTORS LTD</span>
          </div>
          <div className="flex gap-8 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
          <p className="text-sm">
            © {new Date().getFullYear()} MN Electrical Contractors Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-amber-100 selection:text-amber-900">
      <Navbar />
      <main>
        <Hero />
        
        {/* Trust Bar */}
        <div className="bg-white py-12 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-center md:justify-between gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-2 font-bold text-xl"><ShieldCheck className="w-8 h-8 text-amber-600" /> NICEIC APPROVED</div>
              <div className="flex items-center gap-2 font-bold text-xl"><Zap className="w-8 h-8 text-amber-600" /> PART P REGISTERED</div>
              <div className="flex items-center gap-2 font-bold text-xl"><Star className="w-8 h-8 text-amber-600" /> 5-STAR SERVICE</div>
              <div className="flex items-center gap-2 font-bold text-xl"><CheckCircle2 className="w-8 h-8 text-amber-600" /> FULLY INSURED</div>
            </div>
          </div>
        </div>

        <Services />

        {/* About Section */}
        <section id="about" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1558389186-438424b00a32?q=80&w=2070&auto=format&fit=crop" 
                    alt="Electrician at work"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 bg-amber-500 p-8 rounded-3xl shadow-xl hidden md:block">
                  <p className="text-white font-bold text-4xl mb-1">20+</p>
                  <p className="text-amber-100 text-sm font-bold uppercase tracking-wider">Years Experience</p>
                </div>
              </div>
              <div>
                <h2 className="text-sm font-bold text-amber-600 uppercase tracking-[0.2em] mb-4">About Us</h2>
                <p className="text-4xl font-bold text-slate-900 mb-6">Your Trusted Local Electrical Experts</p>
                <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                  <p>
                    MN Electrical Contractors Ltd is a premier electrical service provider based in Arnold, Nottingham. 
                    We have built a reputation for excellence through our commitment to quality, safety, and customer satisfaction.
                  </p>
                  <p>
                    Whether it's a small domestic repair or a large-scale industrial installation, we approach every job 
                    with the same level of professionalism and attention to detail. Our team is fully qualified, 
                    insured, and up-to-date with the latest electrical regulations.
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                    {[
                      "Fully Qualified & Insured",
                      "Competitive Pricing",
                      "Reliable & Punctual",
                      "Clean & Tidy Workmanship",
                      "Free Consultations",
                      "Expert Fault Finding"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-900 font-semibold">
                        <div className="bg-amber-100 p-1 rounded-full">
                          <CheckCircle2 className="w-4 h-4 text-amber-600" />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
