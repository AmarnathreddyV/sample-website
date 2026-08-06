import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, Flower2, Menu, X, Clock, MapPin, Phone, User } from 'lucide-react';
import { Appointment, UserProfile } from '../types';

interface NavbarProps {
  onOpenBooking: (serviceId?: string) => void;
  onOpenMyAppointments: () => void;
  onOpenQuiz: () => void;
  onOpenUserModal?: () => void;
  appointmentsCount: number;
  currentUserProfile?: UserProfile | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenMyAppointments,
  onOpenQuiz,
  onOpenUserModal,
  appointmentsCount,
  currentUserProfile,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services & Pricing', href: '#pricing' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Specialists', href: '#specialists' },
    { name: 'Contact & Hours', href: '#contact' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#070907] text-[#C0D0C0] text-xs py-2 px-4 font-light tracking-wide flex justify-between items-center transition-all border-b border-[#1F271F]">
        <div className="max-w-7xl mx-auto w-full flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 opacity-90">
              <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
              Summer Luxury Rituals: Complimentary Scalp Steam with any Hair Treatment
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-5 text-xs text-[#D4A373]">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Mon-Sat: 9am - 7pm
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> 142 Magnolia Ave, Floral District
            </span>
            <a href="tel:5550192831" className="flex items-center gap-1 hover:text-white transition">
              <Phone className="w-3.5 h-3.5" /> (555) 019-2831
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0A0D0A]/95 backdrop-blur-md shadow-md border-b border-[#243024] py-3'
            : 'bg-[#0A0D0A]/80 backdrop-blur-sm border-b border-[#1A221A] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-[#182218] border border-[#2D3C2D] flex items-center justify-center text-[#D4A373] shadow-xs group-hover:bg-[#D4A373] group-hover:text-[#0A0D0A] transition-colors duration-300">
              <Flower2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif-display text-2xl tracking-tighter uppercase font-light text-[#EAF2EA] block leading-none">
                Bloom Theory
              </span>
              <span className="text-[10px] tracking-[0.2em] text-[#829682] uppercase font-sans mt-1 block">
                Organic Beauty & Hair Artistry
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 font-sans text-xs uppercase tracking-widest text-[#B0C2B0]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#D4A373] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4A373] hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={onOpenQuiz}
              className="text-[11px] uppercase tracking-widest px-3 py-1.5 rounded-full border border-[#324232] text-[#C0D0C0] hover:bg-[#182218] hover:border-[#D4A373]/50 transition flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-[#D4A373]" />
              Find Your Bloom
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3 font-sans">
            {onOpenUserModal && (
              <button
                onClick={onOpenUserModal}
                className="px-3.5 py-2 rounded-full border border-[#324232] text-[#C0D0C0] text-xs font-medium uppercase tracking-wider hover:bg-[#182218] hover:text-[#EAF2EA] transition flex items-center gap-1.5 cursor-pointer"
                title="Manage Name & Mobile Number"
              >
                <User className="w-4 h-4 text-[#D4A373]" />
                <span>{currentUserProfile?.name ? currentUserProfile.name.split(' ')[0] : 'My Details'}</span>
              </button>
            )}

            <button
              onClick={onOpenMyAppointments}
              className="relative px-4 py-2 rounded-full border border-[#324232] text-[#C0D0C0] text-xs font-medium uppercase tracking-wider hover:bg-[#182218] hover:text-[#EAF2EA] transition flex items-center gap-1.5 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#D4A373]" />
              My Bookings
              {appointmentsCount > 0 && (
                <span className="w-5 h-5 bg-[#D4A373] text-[#0A0D0A] text-[10px] font-bold rounded-full flex items-center justify-center -mr-1">
                  {appointmentsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onOpenBooking()}
              className="px-5 py-2.5 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#E2B588] transition-all shadow-sm cursor-pointer flex items-center gap-2"
            >
              <Flower2 className="w-3.5 h-3.5" />
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenMyAppointments}
              className="relative p-2 rounded-full border border-[#324232] text-[#C0D0C0]"
            >
              <Calendar className="w-4 h-4 text-[#D4A373]" />
              {appointmentsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D4A373] text-[#0A0D0A] text-[9px] font-bold rounded-full flex items-center justify-center">
                  {appointmentsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#C0D0C0] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0D100D] border-b border-[#243024] px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-2">
            <div className="flex flex-col space-y-3 font-sans text-xs uppercase tracking-widest">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[#C0D0C0] hover:text-[#D4A373] py-2 border-b border-[#1F291F]"
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuiz();
                }}
                className="text-[#C0D0C0] py-2 flex items-center gap-2 text-xs uppercase tracking-widest text-left"
              >
                <Sparkles className="w-4 h-4 text-[#D4A373]" />
                Find Your Bloom Treatment (Quiz)
              </button>
            </div>
            <div className="pt-2 flex flex-col gap-3 font-sans">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs uppercase tracking-[0.2em] font-semibold text-center flex items-center justify-center gap-2"
              >
                <Flower2 className="w-4 h-4" />
                Book Appointment Online
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
