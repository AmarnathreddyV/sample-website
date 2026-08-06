import React from 'react';
import { Star, Award, Flower2, Sparkles, Calendar } from 'lucide-react';
import { SPECIALISTS_DATA } from '../data/salonData';
import { Specialist } from '../types';

interface SpecialistsSectionProps {
  onSelectArtistToBook: (specialist: Specialist) => void;
}

export const SpecialistsSection: React.FC<SpecialistsSectionProps> = ({
  onSelectArtistToBook,
}) => {
  return (
    <section id="specialists" className="py-20 bg-[#0A0D0A] border-t border-b border-[#1F291F] relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141B14] text-[#C0D0C0] text-xs uppercase tracking-widest border border-[#2B3B2B]">
            <Award className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>Master Artists & Botanical Herbalists</span>
          </div>

          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter uppercase text-[#EAF2EA]">
            Meet Our Bloom Team
          </h2>

          <p className="text-sm sm:text-base text-[#A0B2A0] font-light leading-relaxed">
            Our team of Paris and NYC trained master colorists, nail sculptors, and holistic estheticians dedicated to natural beauty.
          </p>
        </div>

        {/* Specialists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SPECIALISTS_DATA.map((specialist) => (
            <div
              key={specialist.id}
              className="bg-[#121712] rounded-sm p-6 border border-[#243024] shadow-xs hover:shadow-xl hover:border-[#D4A373]/50 transition-all duration-300 flex flex-col justify-between group text-center"
            >
              <div>
                {/* Photo */}
                <div className="relative w-28 h-28 mx-auto mb-4 rounded-t-full overflow-hidden border border-[#D4A373]/30 shadow-inner group-hover:scale-105 transition-transform duration-500">
                  <img
                    src={specialist.photoUrl}
                    alt={specialist.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>

                {/* Rating */}
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0A0D0A] text-xs font-bold text-[#EAF2EA] border border-[#243024] mb-2">
                  <Star className="w-3 h-3 fill-current text-[#D4A373]" />
                  <span>{specialist.rating}</span>
                  <span className="text-[10px] text-[#7C907C]">({specialist.reviewCount})</span>
                </div>

                {/* Name & Title */}
                <h3 className="font-serif-display text-2xl font-light text-[#EAF2EA]">
                  {specialist.name}
                </h3>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#D4A373] font-medium mb-3">
                  {specialist.title}
                </div>

                {/* Bio */}
                <p className="text-xs text-[#A0B2A0] font-light leading-relaxed mb-4 line-clamp-3">
                  {specialist.bio}
                </p>

                {/* Specialty Pills */}
                <div className="flex flex-wrap gap-1 justify-center mb-6">
                  {specialist.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-xs bg-[#1B261B] text-[#90B590] border border-[#2A3B2A] font-medium"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Book button */}
              <button
                onClick={() => onSelectArtistToBook(specialist)}
                className="w-full py-2.5 rounded-sm bg-[#1A221A] hover:bg-[#D4A373] text-[#EAF2EA] hover:text-[#0A0D0A] border border-[#2B3B2B] hover:border-[#D4A373] text-xs uppercase tracking-[0.2em] font-medium transition duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 text-[#D4A373]" />
                <span>Book With {specialist.name.split(' ')[0]}</span>
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
