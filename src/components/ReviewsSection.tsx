import React from 'react';
import { Star, Quote, Sparkles } from 'lucide-react';
import { REVIEWS_DATA } from '../data/salonData';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#0A0D0A] relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141B14] text-[#C0D0C0] text-xs uppercase tracking-widest border border-[#2B3B2B]">
            <Star className="w-3.5 h-3.5 fill-current text-[#D4A373]" />
            <span>Verified Client Experiences</span>
          </div>

          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter uppercase text-[#EAF2EA]">
            Love Notes from Our Bloom Community
          </h2>

          <p className="text-sm sm:text-base text-[#A0B2A0] font-light leading-relaxed">
            Read authentic reviews from clients who have experienced our botanical hair coloring, floral gel art, and organic facial rituals.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS_DATA.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#121712] rounded-sm p-6 sm:p-8 border border-[#243024] shadow-xs flex flex-col justify-between space-y-4 relative"
            >
              <Quote className="w-8 h-8 text-[#D4A373]/40 absolute top-6 right-6" />

              <div className="space-y-3">
                {/* Rating Stars */}
                <div className="flex gap-1 text-[#D4A373]">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-[#A0B2A0] font-light leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#243024]">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-[#D4A373]/30 opacity-90"
                />
                <div>
                  <div className="text-sm font-semibold text-[#EAF2EA] uppercase tracking-wider">{rev.author}</div>
                  <div className="text-[10px] text-[#7C907C] uppercase tracking-widest font-medium">{rev.service}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
