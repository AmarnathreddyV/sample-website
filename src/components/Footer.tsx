import React, { useState } from 'react';
import { Flower2, Mail, Send, CheckCircle2, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) setSubscribed(true);
  };

  return (
    <footer className="bg-[#070A07] text-[#EAF2EA] pt-16 pb-10 relative overflow-hidden font-sans border-t border-[#1F291F]">
      
      {/* Subtle background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4A373]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* VIP Newsletter Subscription Banner */}
        <div className="bg-[#121712] p-8 sm:p-10 rounded-sm border border-[#263326] shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4A373] font-medium">
              Join The Bloom Circle
            </span>
            <h3 className="font-serif-display text-2xl sm:text-3xl font-light uppercase tracking-tight text-[#EAF2EA]">
              Enjoy 15% Off Your First Botanical Ritual
            </h3>
            <p className="text-xs text-[#A0B2A0] font-light max-w-md leading-relaxed">
              Subscribe to receive seasonal hair care tips, private invitations to bridal showcases, and special botanical offers.
            </p>
          </div>

          <div className="w-full lg:w-auto min-w-[320px]">
            {subscribed ? (
              <div className="bg-[#1B261B] text-[#D4A373] p-3 rounded-sm text-center text-xs font-medium flex items-center justify-center gap-2 border border-[#2A3B2A] uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-[#D4A373]" />
                <span>You're subscribed! Check your inbox for your 15% code.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <div className="relative w-full">
                  <Mail className="w-4 h-4 text-[#D4A373] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-[#0A0D0A] border border-[#243024] rounded-sm text-xs text-[#EAF2EA] placeholder-[#5C705C] focus:outline-none focus:ring-1 focus:ring-[#D4A373]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-sm bg-[#D4A373] hover:bg-[#E2B588] text-[#0A0D0A] text-xs font-semibold uppercase tracking-[0.2em] transition shrink-0 cursor-pointer shadow-md"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-6 border-t border-[#1F291F] text-xs text-[#A0B2A0]">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#D4A373] text-[#0A0D0A] flex items-center justify-center font-bold">
                <Flower2 className="w-4 h-4" />
              </div>
              <span className="font-serif-display text-2xl uppercase tracking-tight text-[#EAF2EA]">Bloom Theory</span>
            </div>
            <p className="text-xs text-[#7C907C] font-light leading-relaxed">
              Boutique organic hair studio, botanical nail gallery, and holistic skin sanctuary in Floral District.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-2">
            <h4 className="font-serif-display text-base text-[#D4A373] font-light uppercase tracking-wider mb-3">Explore</h4>
            <ul className="space-y-2 text-[#A0B2A0] font-light">
              <li><a href="#pricing" className="hover:text-[#D4A373] transition">Services & Pricing Menu</a></li>
              <li><a href="#gallery" className="hover:text-[#D4A373] transition">Online Lookbook Gallery</a></li>
              <li><a href="#specialists" className="hover:text-[#D4A373] transition">Master Stylists & Artists</a></li>
              <li><a href="#contact" className="hover:text-[#D4A373] transition">Location & Contact</a></li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="space-y-2">
            <h4 className="font-serif-display text-base text-[#D4A373] font-light uppercase tracking-wider mb-3">Botanical Rituals</h4>
            <ul className="space-y-2 text-[#A0B2A0] font-light">
              <li>Botanical Gloss & Dry Cut</li>
              <li>Pearlescent Floral Balayage</li>
              <li>Pressed Wildflower Gel Nails</li>
              <li>Rose Quartz Dewy Glow Facial</li>
              <li>The Blooming Bride Full Suite</li>
            </ul>
          </div>

          {/* Col 4: Address & Contact */}
          <div className="space-y-2">
            <h4 className="font-serif-display text-base text-[#D4A373] font-light uppercase tracking-wider mb-3">Sanctuary Location</h4>
            <p className="text-[#A0B2A0] font-light">142 Magnolia Avenue, Suite B</p>
            <p className="text-[#A0B2A0] font-light">Floral District, CA 90210</p>
            <p className="text-[#EAF2EA] font-medium pt-1">Phone: (555) 019-2831</p>
            <p className="text-[#7C907C] font-light">Hours: Mon-Sat 9am-7pm • Sun 10am-5pm</p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1F291F] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#7C907C] uppercase tracking-wider">
          <div>
            © {new Date().getFullYear()} Bloom Theory Salon & Spa. All Rights Reserved.
          </div>

          <div className="flex items-center gap-1">
            <span>Crafted with pure floral intention</span>
            <Heart className="w-3 h-3 text-[#D4A373] fill-current" />
          </div>
        </div>

      </div>
    </footer>
  );
};
