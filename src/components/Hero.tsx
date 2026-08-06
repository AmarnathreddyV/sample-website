import React from 'react';
import { Flower2, Sparkles, Star, Award, ShieldCheck, ArrowRight, HeartHandshake } from 'lucide-react';
import { heroSalonImg } from '../data/salonData';

interface HeroProps {
  onOpenBooking: (serviceCategory?: string) => void;
  onOpenQuiz: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenQuiz }) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 bg-radial-soft">
      {/* Decorative floral blurred background spheres */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#162618]/70 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#241E14]/60 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#141B14] text-[#C0D0C0] text-xs font-sans tracking-widest uppercase border border-[#2B3B2B]">
              <Flower2 className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Boutique Organic Salon & Luxury Spa</span>
            </div>

            <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-7xl font-light tracking-tighter leading-tight text-[#EAF2EA] uppercase">
              Elevate Your Beauty <br className="hidden sm:inline" />
              <span className="italic font-light text-[#D4A373] lowercase">with</span> Modern Elegance
            </h1>

            <p className="text-base sm:text-lg text-[#A0B2A0] max-w-2xl font-light leading-relaxed">
              Experience Bloom Theory — a premium studio offering luxury hair artistry, glowing skin rituals, and non-toxic pampering tailored for every unique style.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 font-sans">
              <button
                onClick={() => onOpenBooking()}
                className="w-full sm:w-auto px-8 py-4 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold tracking-[0.2em] uppercase shadow-md hover:bg-[#E2B588] transition-all cursor-pointer flex items-center justify-center gap-2 group"
              >
                <span>Schedule Appointment</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenQuiz}
                className="w-full sm:w-auto px-7 py-4 rounded-sm bg-transparent border border-[#324232] text-[#EAF2EA] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#182218] transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#D4A373]" />
                <span>Take Beauty Quiz</span>
              </button>
            </div>

            {/* Quick Category Jump Badges */}
            <div className="pt-4 font-sans">
              <span className="text-xs uppercase tracking-[0.2em] text-[#7C907C] font-medium block mb-3">
                Quick Book By Service:
              </span>
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                {[
                  { name: 'Hair & Balayage', category: 'Hair' },
                  { name: 'Pressed Flower Nails', category: 'Nails' },
                  { name: 'Dewy Facials', category: 'Skin' },
                  { name: 'Lash & Brow', category: 'Lash & Brow' },
                  { name: 'Bridal Suite', category: 'Bridal' },
                ].map((item) => (
                  <button
                    key={item.category}
                    onClick={() => onOpenBooking(item.category)}
                    className="px-3.5 py-1.5 rounded-full bg-[#141B14] border border-[#2A3A2A] text-[11px] uppercase tracking-wider text-[#B0C2B0] hover:bg-[#202E20] hover:text-[#EAF2EA] hover:border-[#D4A373]/40 transition cursor-pointer"
                  >
                    + {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Social Proof Stats */}
            <div className="pt-6 border-t border-dotted border-[#2A3A2A] grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <div className="flex items-center justify-center lg:justify-start gap-1 text-[#EAF2EA] font-serif-display text-3xl font-light">
                  4.98 <Star className="w-4 h-4 fill-current text-[#D4A373]" />
                </div>
                <div className="text-[10px] uppercase tracking-widest text-[#7C907C] font-sans mt-1">350+ Verified Reviews</div>
              </div>
              <div>
                <div className="font-serif-display text-3xl font-light text-[#EAF2EA]">100%</div>
                <div className="text-[10px] uppercase tracking-widest text-[#7C907C] font-sans mt-1">Organic & Vegan</div>
              </div>
              <div>
                <div className="font-serif-display text-3xl font-light text-[#EAF2EA]">12k+</div>
                <div className="text-[10px] uppercase tracking-widest text-[#7C907C] font-sans mt-1">Blossomed Clients</div>
              </div>
            </div>

          </div>

          {/* Right Image Feature & Floating Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Decorative Arched Image Frame */}
              <div className="relative rounded-t-full overflow-hidden shadow-2xl border-2 border-[#D4A373]/30 bg-[#141B14]">
                <img
                  src={heroSalonImg}
                  alt="Bloom Theory Boutique Salon Interior"
                  referrerPolicy="no-referrer"
                  className="w-full h-[450px] lg:h-[520px] object-cover hover:scale-105 transition-transform duration-700 opacity-90"
                />
                {/* Gradient Overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D0A] via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 text-[#EAF2EA] space-y-1">
                  <span className="text-[10px] font-sans font-medium tracking-[0.2em] uppercase text-[#D4A373]">
                    142 Magnolia Avenue, Suite B
                  </span>
                  <h3 className="font-serif-display text-2xl font-light">
                    Serene Private Styling Suites
                  </h3>
                </div>
              </div>

              {/* Floating Badge Top Right */}
              <div className="absolute -top-4 -right-4 sm:right-2 bg-[#121712]/95 backdrop-blur-md border border-[#2D3B2D] rounded-sm p-3.5 shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1B261B] border border-[#2B3A2B] flex items-center justify-center text-[#D4A373]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#EAF2EA] uppercase tracking-wider font-sans">Clean Beauty Promise</div>
                  <div className="text-[10px] text-[#7C907C] uppercase tracking-widest font-sans">Ammonia & Paraben Free</div>
                </div>
              </div>

              {/* Floating Badge Bottom Left */}
              <div className="absolute -bottom-4 -left-4 sm:left-2 bg-[#121712]/95 backdrop-blur-md border border-[#2D3B2D] rounded-sm p-3.5 shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1B261B] border border-[#2B3A2B] flex items-center justify-center text-[#D4A373]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#EAF2EA] uppercase tracking-wider font-sans">Master Stylists</div>
                  <div className="text-[10px] text-[#7C907C] uppercase tracking-widest font-sans">Paris & NYC Trained</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
