"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  MessageCircle,
  Calendar,
  MapPin,
  Clock,
  Star,
  Menu,
  X,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  Activity,
  Smile,
  CheckCircle2,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

// --- REUSABLE ANIMATION COMPONENT ---
const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Home() {
  // --------------------------------------------------------------------------
  // PASTE YOUR WEB3FORMS ACCESS KEY HERE
  // --------------------------------------------------------------------------
  const WEB3FORMS_ACCESS_KEY = "7b9b1ba8-0304-4d64-8ddb-73a3a9443fd1";

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "submitted" | "error">("idle");

  const PHONE_NUMBER = "0806 631 0546";
  const WHATSAPP_LINK = `https://wa.me/2348066310546`;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");

    const formData = new FormData(e.currentTarget);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "New Appointment Request - PHIL Dental Clinic");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setFormStatus("submitted");
      } else {
        setFormStatus("error");
      }
    } catch (error) {
      setFormStatus("error");
    }
  };

  return (
    <main className="relative min-h-screen">
      {/* ==================== 1. NAVBAR ==================== */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md py-3" : "bg-white/95 py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center max-w-7xl">
          <div className="flex items-center gap-2">
            <Activity className="w-8 h-8 text-teal-600" />
            <span className="text-xl md:text-2xl font-bold text-blue-950 tracking-tight">
              PHIL Dental Clinic
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            <div className="flex gap-6 text-sm font-medium text-slate-600">
              <a href="#home" className="hover:text-teal-600 transition-colors">Home</a>
              <a href="#about" className="hover:text-teal-600 transition-colors">About</a>
              <a href="#services" className="hover:text-teal-600 transition-colors">Services</a>
              <a href="#reviews" className="hover:text-teal-600 transition-colors">Reviews</a>
              <a href="#contact" className="hover:text-teal-600 transition-colors">Contact</a>
            </div>
            <a
              href="#appointment"
              className="bg-blue-950 hover:bg-blue-900 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-sm hover:shadow"
            >
              Book an Appointment
            </a>
          </div>

          <button
            className="lg:hidden p-2 text-slate-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t mt-3 px-4 py-4 shadow-lg overflow-hidden"
            >
              <div className="flex flex-col gap-4 text-center">
                <a href="#home" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 font-medium py-2">Home</a>
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 font-medium py-2">About</a>
                <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 font-medium py-2">Services</a>
                <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 font-medium py-2">Reviews</a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 font-medium py-2">Contact</a>
                <a
                  href="#appointment"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-blue-950 text-white px-6 py-3 rounded-xl font-medium mt-2"
                >
                  Book an Appointment
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ==================== 2. HERO ==================== */}
      <section id="home" className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-slate-50">
        <div className="container mx-auto max-w-7xl flex flex-col lg:flex-row items-center gap-12">
          <FadeIn className="flex-1 lg:pr-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 text-teal-700 font-medium text-sm mb-6 border border-teal-100">
              <div className="flex gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span>5.0 rating · 38 Google reviews</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-950 leading-tight mb-6">
              Quality Dental Care in Ikeja, <span className="text-teal-600">When You Need It.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              Professional, patient-focused dental care in Ikeja with access to services whenever you need them.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="#appointment"
                className="flex items-center justify-center gap-2 bg-blue-950 hover:bg-blue-900 text-white px-8 py-3.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg text-lg"
              >
                <Calendar className="w-5 h-5" />
                Book an Appointment
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-3.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg text-lg"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
            </div>
            <div className="flex items-center gap-3 text-slate-700 font-medium">
              <Phone className="w-5 h-5 text-teal-600" />
              <span>Call {PHONE_NUMBER}</span>
              <span className="text-slate-300">|</span>
              <span className="flex items-center gap-1 text-teal-600">
                <Clock className="w-4 h-4" /> Open 24 Hours
              </span>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2} className="flex-1 w-full">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square md:aspect-[4/3] w-full">
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1600&auto=format&fit=crop"
                alt="Modern dental clinic"
                className="object-cover w-full h-full"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 to-transparent"></div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ==================== 3. TRUST / SOCIAL PROOF ==================== */}
      <section className="py-8 bg-blue-950 text-white">
        <div className="container mx-auto max-w-7xl px-4 flex flex-col md:flex-row justify-around items-center gap-8 divide-y md:divide-y-0 md:divide-x divide-white/20 text-center">
          <div className="w-full md:w-1/3 pt-4 md:pt-0">
            <div className="flex justify-center gap-1 text-amber-400 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current" />
              ))}
            </div>
            <p className="text-2xl font-bold">5.0 Google Rating</p>
          </div>
          <div className="w-full md:w-1/3 pt-4 md:pt-0">
            <p className="text-4xl font-bold text-teal-400 mb-1">38+</p>
            <p className="text-lg font-medium text-blue-100">Google Reviews</p>
          </div>
          <div className="w-full md:w-1/3 pt-4 md:pt-0">
            <p className="text-4xl font-bold text-teal-400 mb-1">24/7</p>
            <p className="text-lg font-medium text-blue-100">Care Availability</p>
          </div>
        </div>
      </section>

      {/* ==================== 4. ABOUT ==================== */}
      <section id="about" className="py-20 md:py-32 px-4 bg-white">
        <div className="container mx-auto max-w-7xl flex flex-col lg:flex-row-reverse items-center gap-12 md:gap-20">
          <FadeIn className="flex-1">
            <h2 className="text-teal-600 font-bold uppercase tracking-wider text-sm mb-3">
              About PHIL Dental Clinic
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-blue-950 mb-6 leading-tight">
              Committed to Your Comfort and Dental Health
            </h3>
            <div className="space-y-4 text-slate-600 text-lg leading-relaxed mb-8">
              <p>
                At PHIL Dental Clinic, we understand that visiting the dentist can sometimes feel daunting. That’s why our focus is entirely on <strong>patient comfort and high-quality treatment</strong>.
              </p>
              <p>
                Located in the heart of Ikeja at the Lagos Airport Hotel complex, we provide professional care with full transparency, taking time to give clear explanations so you feel completely at ease.
              </p>
            </div>
            
            <a
              href="#appointment"
              className="inline-flex items-center gap-2 bg-blue-50 text-blue-950 px-6 py-3 rounded-xl font-medium hover:bg-blue-100 transition-colors"
            >
              Book Your Visit <ChevronRight className="w-4 h-4" />
            </a>
          </FadeIn>
          
          <FadeIn delay={0.2} className="flex-1 w-full">
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-square md:aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1600&auto=format&fit=crop"
                alt="Dentist working with patient"
                className="object-cover w-full h-full"
                loading="lazy"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ==================== 5. WHY CHOOSE US ==================== */}
      <section className="py-20 md:py-32 px-4 bg-slate-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-4">Why Choose Us</h2>
            <p className="text-slate-600 text-lg">Built on trust, professional service, and patient satisfaction.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Patient-Centred Care", desc: "Gentle, calm, and reassuring care for both adults and young children." },
              { title: "Professional Service", desc: "Knowledgeable treatment delivered in a clean, state-of-the-art environment." },
              { title: "Prompt Attention", desc: "Minimal wait times and immediate response to all inquiries and visits." },
              { title: "Value-Conscious Care", desc: "Affordable, transparent pricing without compromising on treatment quality." },
            ].map((benefit, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="bg-white p-8 rounded-2xl h-full border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 mb-6">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-blue-950 mb-3">{benefit.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{benefit.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 6. SERVICES ==================== */}
      <section id="services" className="py-20 md:py-32 px-4 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-teal-600 font-bold uppercase tracking-wider text-sm mb-3">Our Services</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-blue-950 mb-4">Comprehensive Dental Solutions</h3>
            <p className="text-slate-600 text-lg">
              Tailored care ranging from preventive checkups to complex restorations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "General Dental Care", desc: "Routine examinations, teeth cleaning, and primary oral health assessments.", icon: Activity },
              { title: "Dental Emergencies", desc: "24/7 immediate assistance for sudden toothache, trauma, or urgent issues.", icon: ShieldAlert },
              { title: "Scaling & Polishing", desc: "Thorough deep cleaning to remove tartar, plaque, and restore fresh breath.", icon: Sparkles },
              { title: "Tooth Extraction", desc: "Safe and pain-free removal of deeply decayed or troublesome teeth.", icon: CheckCircle2 },
              { title: "Restorative Dentistry", desc: "Root canals and filling treatments to repair damaged tooth structure.", icon: ShieldCheck },
              { title: "Smile Restoration", desc: "Aesthetic fixes and dental bridges to give you a complete, confident smile.", icon: Smile },
            ].map((service, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 h-full flex flex-col">
                  <div className="w-12 h-12 bg-teal-100/60 rounded-xl flex items-center justify-center text-teal-700 mb-6">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-blue-950 mb-3">{service.title}</h4>
                  <p className="text-slate-600 mb-6 flex-grow leading-relaxed">{service.desc}</p>
                  <a href="#appointment" className="text-teal-600 font-medium inline-flex items-center gap-1 hover:gap-2 transition-all mt-auto">
                    Book Service <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 7. 24/7 EMERGENCY CTA ==================== */}
      <section className="py-20 px-4 bg-teal-600 text-white text-center">
        <div className="container mx-auto max-w-3xl">
          <ShieldAlert className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Need Urgent Dental Care?</h2>
          <p className="text-lg md:text-xl text-teal-50 mb-8 max-w-xl mx-auto">
            Our clinic is open 24 hours a day, 7 days a week. Get in touch immediately for sudden pain or emergencies.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`} className="bg-white text-teal-700 px-8 py-3.5 rounded-xl font-bold text-lg hover:bg-slate-100 transition-colors shadow-lg flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" /> Call Now
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="bg-blue-950 text-white px-8 py-3.5 rounded-xl font-bold text-lg hover:bg-blue-900 transition-colors shadow-lg flex items-center justify-center gap-2">
              <MessageCircle className="w-5 h-5" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 8. REVIEWS ==================== */}
      <section id="reviews" className="py-20 md:py-32 px-4 bg-slate-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-teal-600 font-bold uppercase tracking-wider text-sm mb-3">Reviews</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-blue-950 mb-3">Real Google Reviews</h3>
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200 mt-2">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="font-bold text-blue-950 text-sm">5.0 Out of 5 Stars</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              "My son had an emergency and Dr Phil was kind enough to squeeze us in last minute. He was very patient with my 4-year-old and reassuring through the process.",
              "I brought my sister in for teeth extraction and the dentist did a great job. He attended to us calmly and promptly.",
              "The overall service is impeccable, and for the quality of service they deliver, the pricing is quite affordable.",
            ].map((review, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex text-amber-400 mb-4">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <p className="text-slate-700 italic">"{review}"</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                    <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 font-bold">
                      {String.fromCharCode(65 + index)}
                    </div>
                    <div>
                      <p className="font-bold text-blue-950 text-sm">Verified Patient</p>
                      <p className="text-xs text-slate-500">Google Review</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="text-center">
            <a 
              href="https://maps.google.com/?q=PHIL+Dental+Clinic+111+Awolowo+Way+Ikeja+Lagos" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors"
            >
              View all Google Reviews <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 9. APPOINTMENT (WEB3FORM INTEGRATION) ==================== */}
      <section id="appointment" className="py-20 md:py-32 px-4 bg-white">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-3">Book Your Dental Visit</h2>
            <p className="text-slate-600">Fill out the details below to submit an appointment request.</p>
          </div>

          <div className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-200 shadow-xl">
            {formStatus === "submitted" ? (
              <div className="bg-teal-50 text-teal-700 p-8 rounded-2xl border border-teal-200 flex flex-col items-center text-center">
                <CheckCircle2 className="w-12 h-12 mb-3 text-teal-600" />
                <h4 className="font-bold text-xl mb-2">Request Received!</h4>
                <p className="text-sm max-w-md mb-6">Thank you. An email notification has been dispatched, and the clinic will reach out to confirm your scheduled time.</p>
                <button 
                  onClick={() => setFormStatus("idle")} 
                  className="text-sm text-teal-700 font-semibold underline"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                {formStatus === "error" && (
                  <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm flex items-center gap-2 border border-red-100">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>Submission failed. Please try again or call us directly.</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Full Name</label>
                    <input name="name" required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white" placeholder="John Doe" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Phone Number</label>
                    <input name="phone" required type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white" placeholder="080..." />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Preferred Date</label>
                    <input name="preferred_date" type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white text-slate-600" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Preferred Time</label>
                    <select name="preferred_time" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white text-slate-600">
                      <option value="Morning">Morning</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Evening">Evening</option>
                      <option value="Emergency (As soon as possible)">Emergency (As soon as possible)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">Reason for Visit / Message</label>
                  <textarea name="message" rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white resize-none" placeholder="Describe your dental needs..."></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={formStatus === "submitting"}
                  className="w-full bg-blue-950 text-white font-bold py-4 rounded-xl hover:bg-blue-900 transition-colors shadow-md disabled:opacity-50 text-lg"
                >
                  {formStatus === "submitting" ? "Sending Request..." : "Request Appointment"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ==================== 10. CONTACT ==================== */}
      <section id="contact" className="py-20 md:py-32 px-4 bg-slate-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-3">Contact & Location</h2>
            <p className="text-slate-600">Find us in Ikeja or reach out directly.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-blue-950 text-lg mb-2">Address</h4>
              <p className="text-slate-600 leading-relaxed text-sm">
                Ste B1, Lagos Airport Hotel,<br />
                Ekiti Plaza, 111 Awolowo Way,<br />
                Ikeja, Lagos 100261, Nigeria
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-blue-950 text-lg mb-2">Phone & WhatsApp</h4>
              <p className="text-slate-600 text-sm mb-1">{PHONE_NUMBER}</p>
              <p className="text-slate-600 text-sm">WhatsApp Available</p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-blue-950 text-lg mb-2">Operating Hours</h4>
              <p className="text-slate-600 text-sm">Open 24 Hours, 7 Days a week</p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a 
              href="https://maps.google.com/?q=PHIL+Dental+Clinic+111+Awolowo+Way+Ikeja+Lagos" 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center gap-2 bg-blue-950 text-white px-8 py-3.5 rounded-xl font-medium hover:bg-blue-900 transition"
            >
              Open Google Maps <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 11. FOOTER ==================== */}
      <footer className="bg-blue-950 text-slate-300 py-12 border-t border-blue-900">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Activity className="w-6 h-6 text-teal-400" />
            <span className="text-xl font-bold text-white tracking-tight">PHIL Dental Clinic</span>
          </div>
          <p className="text-sm text-slate-400 mb-6">© {new Date().getFullYear()} PHIL Dental Clinic. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}