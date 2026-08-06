import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  Flower2,
  Instagram,
  Facebook,
  Share2,
} from 'lucide-react';
import { FAQS_DATA } from '../data/salonData';
import { ContactFormData } from '../types';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
    preferredContactMethod: 'Email',
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-[#0A0D0A] relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141B14] text-[#C0D0C0] text-xs uppercase tracking-widest border border-[#2B3B2B]">
            <MapPin className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>Visit Our Botanical Sanctuary</span>
          </div>

          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter uppercase text-[#EAF2EA]">
            Location, Hours & Inquiries
          </h2>

          <p className="text-sm sm:text-base text-[#A0B2A0] font-light leading-relaxed">
            Have questions about bridal styling, custom organic formulations, or group pampering? Reach out to our concierge team.
          </p>
        </div>

        {/* Grid: Contact Info + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left: Salon Info & Map Visual */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#121712] p-6 sm:p-8 rounded-sm border border-[#243024] space-y-6">
              <h3 className="font-serif-display text-3xl font-light uppercase tracking-tight text-[#EAF2EA] flex items-center gap-2">
                <Flower2 className="w-5 h-5 text-[#D4A373]" />
                Bloom Theory Boutique
              </h3>

              <div className="space-y-4 text-xs text-[#A0B2A0]">
                
                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-full bg-[#0A0D0A] text-[#D4A373] border border-[#243024] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-[#EAF2EA] block text-xs uppercase tracking-widest font-semibold">Address</strong>
                    <span>142 Magnolia Avenue, Suite B</span>
                    <span className="block text-[#7C907C]">Floral District, CA 90210</span>
                  </div>
                </div>

                {/* Phone & Email */}
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-full bg-[#0A0D0A] text-[#D4A373] border border-[#243024] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-[#EAF2EA] block text-xs uppercase tracking-widest font-semibold">Concierge Phone</strong>
                    <a href="tel:5550192831" className="hover:text-[#D4A373] transition font-medium">
                      (555) 019-2831
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-full bg-[#0A0D0A] text-[#D4A373] border border-[#243024] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-[#EAF2EA] block text-xs uppercase tracking-widest font-semibold">Email Concierge</strong>
                    <a href="mailto:hello@bloomtheorysalon.com" className="hover:text-[#D4A373] transition font-medium">
                      hello@bloomtheorysalon.com
                    </a>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start gap-3 pt-2 border-t border-[#243024]">
                  <div className="p-2.5 rounded-full bg-[#0A0D0A] text-[#D4A373] border border-[#243024] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-[#EAF2EA] block text-xs uppercase tracking-widest font-semibold mb-1">
                      Operating Hours
                    </strong>
                    <div className="space-y-0.5 text-[#A0B2A0]">
                      <div className="flex justify-between gap-6">
                        <span>Monday - Saturday:</span>
                        <span className="font-semibold text-[#EAF2EA]">9:00 AM - 7:00 PM</span>
                      </div>
                      <div className="flex justify-between gap-6">
                        <span>Sunday:</span>
                        <span className="font-semibold text-[#EAF2EA]">10:00 AM - 5:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Social Media */}
              <div className="pt-4 border-t border-[#243024] flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider font-medium text-[#C0D0C0]">Follow Our Lookbook:</span>
                <div className="flex gap-2">
                  <a
                    href="#"
                    className="w-8 h-8 rounded-full bg-[#0A0D0A] hover:bg-[#D4A373] hover:text-[#0A0D0A] border border-[#243024] flex items-center justify-center text-[#C0D0C0] transition"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 rounded-full bg-[#0A0D0A] hover:bg-[#D4A373] hover:text-[#0A0D0A] border border-[#243024] flex items-center justify-center text-[#C0D0C0] transition"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 rounded-full bg-[#0A0D0A] hover:bg-[#D4A373] hover:text-[#0A0D0A] border border-[#243024] flex items-center justify-center text-[#C0D0C0] transition"
                  >
                    <Share2 className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Simulated Map Visual Card */}
            <div className="relative rounded-sm overflow-hidden border border-[#263326] h-48 bg-[#141B14] flex items-center justify-center text-center p-6 shadow-xs">
              <div className="space-y-2">
                <MapPin className="w-8 h-8 text-[#D4A373] mx-auto animate-bounce" />
                <div className="font-serif-display text-xl uppercase tracking-tight text-[#EAF2EA]">
                  Located in Magnolia Court
                </div>
                <div className="text-xs text-[#7C907C] uppercase tracking-wider">
                  Complimentary 2-hour parking behind salon
                </div>
              </div>
            </div>

          </div>

          {/* Right: Integrated Contact Form */}
          <div className="lg:col-span-7 bg-[#121712] p-6 sm:p-8 rounded-sm border border-[#243024] shadow-xs">
            
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-in zoom-in-95">
                <div className="w-14 h-14 rounded-full bg-[#1B261B] text-[#D4A373] flex items-center justify-center mx-auto border border-[#2A3B2A]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif-display text-3xl font-light uppercase tracking-tight text-[#EAF2EA]">
                  Thank You for Reaching Out
                </h3>
                <p className="text-xs text-[#A0B2A0] max-w-sm mx-auto">
                  Our salon concierge will review your message and get back to you within 4 business hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      subject: 'General Inquiry',
                      message: '',
                      preferredContactMethod: 'Email',
                    });
                  }}
                  className="px-6 py-2.5 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#E2B588] transition cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-serif-display text-3xl font-light uppercase tracking-tight text-[#EAF2EA]">
                    Send a Message to Our Concierge
                  </h3>
                  <p className="text-xs text-[#7C907C]">
                    Fill out the form below for custom bridal quotes, press inquiries, or general questions.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#C0D0C0] mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Clara Dupont"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none placeholder-[#5C705C]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#C0D0C0] mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. clara@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none placeholder-[#5C705C]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#C0D0C0] mb-1">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none placeholder-[#5C705C]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#C0D0C0] mb-1">Topic</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none cursor-pointer"
                    >
                      <option value="General Inquiry" className="bg-[#0A0D0A]">General Inquiry</option>
                      <option value="Bridal Suite Booking" className="bg-[#0A0D0A]">Bridal Suite Booking</option>
                      <option value="Organic Products & Allergies" className="bg-[#0A0D0A]">Organic Products & Allergies</option>
                      <option value="Gift Cards & Packages" className="bg-[#0A0D0A]">Gift Cards & Packages</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#C0D0C0] mb-1">Message *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="How can our botanical team assist you?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none placeholder-[#5C705C]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#E2B588] transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <Send className="w-4 h-4 text-[#0A0D0A]" />
                  <span>Send Message</span>
                </button>
              </form>
            )}

          </div>

        </div>

        {/* FAQ Accordion */}
        <div className="pt-10 border-t border-[#243024]">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
            <h3 className="font-serif-display text-3xl sm:text-4xl font-light uppercase tracking-tight text-[#EAF2EA]">
              Frequently Asked Questions
            </h3>
            <p className="text-xs text-[#7C907C] uppercase tracking-wider">
              Quick answers about our salon policies, organic products, and appointments.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS_DATA.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#121712] rounded-sm border border-[#243024] overflow-hidden transition"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 cursor-pointer font-serif-display text-xl font-light uppercase tracking-tight text-[#EAF2EA] hover:text-[#D4A373]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#D4A373] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-[#A0B2A0] font-light leading-relaxed animate-in fade-in border-t border-[#1F291F] pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
