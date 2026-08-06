import React, { useState, useMemo } from 'react';
import { Search, Clock, Sparkles, Check, Leaf, ChevronRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/salonData';
import { ServiceCategory, Service } from '../types';

interface ServicesPricingMenuProps {
  onSelectServiceToBook: (service: Service) => void;
}

export const ServicesPricingMenu: React.FC<ServicesPricingMenuProps> = ({
  onSelectServiceToBook,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [organicOnly, setOrganicOnly] = useState(false);

  const categories: (ServiceCategory | 'All')[] = [
    'All',
    'Hair',
    'Nails',
    'Skin',
    'Lash & Brow',
    'Bridal',
  ];

  const filteredServices = useMemo(() => {
    return SERVICES_DATA.filter((service) => {
      const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
      const matchesSearch =
        service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesOrganic = !organicOnly || service.isOrganic;

      return matchesCategory && matchesSearch && matchesOrganic;
    });
  }, [selectedCategory, searchQuery, organicOnly]);

  return (
    <section id="pricing" className="py-20 bg-[#0A0D0A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 font-sans">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141B14] text-[#C0D0C0] text-xs uppercase tracking-widest border border-[#2B3B2B]">
            <Leaf className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>Categorized Pricing & Ritual Menu</span>
          </div>

          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter uppercase text-[#EAF2EA]">
            Luxury Services & Pricing
          </h2>

          <p className="text-sm sm:text-base text-[#A0B2A0] font-light leading-relaxed max-w-2xl mx-auto">
            Every ritual is crafted with pure flower essences, cold-pressed oils, and non-toxic formulas. Select any service to lock in your date.
          </p>
        </div>

        {/* Controls: Search & Category Tabs */}
        <div className="space-y-6 mb-10 font-sans">
          
          {/* Top Bar: Search and Organic Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#121712] p-3 rounded-sm border border-[#243024] shadow-xs">
            
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#7C907C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search services (e.g., Balayage, Facials)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#0A0D0A] border border-[#1F291F] rounded-xs text-xs text-[#EAF2EA] placeholder-[#6C806C] focus:outline-none focus:ring-1 focus:ring-[#D4A373]"
              />
            </div>

            {/* Organic Filter Toggle */}
            <label className="flex items-center gap-2 cursor-pointer text-xs uppercase tracking-wider text-[#A0B2A0] select-none">
              <input
                type="checkbox"
                checked={organicOnly}
                onChange={(e) => setOrganicOnly(e.target.checked)}
                className="w-4 h-4 rounded-xs border-[#2B3B2B] text-[#D4A373] accent-[#D4A373] cursor-pointer"
              />
              <Leaf className="w-3.5 h-3.5 text-[#D4A373]" />
              Show 100% Organic Rituals Only
            </label>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-sm text-xs uppercase tracking-widest font-medium whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#D4A373] text-[#0A0D0A] shadow-sm font-semibold'
                      : 'bg-[#121712] text-[#A0B2A0] border border-[#243024] hover:border-[#354635]'
                  }`}
                >
                  {cat === 'All' ? '✨ All Rituals' : cat}
                </button>
              );
            })}
          </div>

        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 bg-[#121712] rounded-sm border border-dashed border-[#243024] space-y-3 font-sans">
            <Sparkles className="w-8 h-8 text-[#D4A373] mx-auto" />
            <p className="text-base text-[#A0B2A0] font-light">No services matched your filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setOrganicOnly(false);
              }}
              className="text-xs text-[#D4A373] uppercase tracking-widest underline font-medium"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-[#121712] rounded-sm p-6 border border-[#243024] hover:border-[#D4A373]/50 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Popular Highlight Badge */}
                {service.isPopular && (
                  <div className="absolute top-0 right-0 bg-[#D4A373] text-[#0A0D0A] text-[9px] font-sans font-bold px-3 py-1 rounded-bl-sm uppercase tracking-widest flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#0A0D0A]" />
                    Client Favorite
                  </div>
                )}

                <div>
                  {/* Category & Organic tag */}
                  <div className="flex items-center gap-2 mb-3 font-sans">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#7C907C]">
                      {service.category}
                    </span>
                    {service.isOrganic && (
                      <span className="inline-flex items-center gap-1 text-[9px] px-2 py-0.5 rounded-full bg-[#1B261B] text-[#90B590] uppercase tracking-wider font-medium border border-[#2A3B2A]">
                        <Leaf className="w-2.5 h-2.5 text-[#D4A373]" /> Organic
                      </span>
                    )}
                  </div>

                  {/* Title & Price */}
                  <div className="flex items-baseline justify-between gap-3 mb-2 border-b border-dotted border-[#243024] pb-3">
                    <h3 className="font-serif-display text-2xl font-light text-[#EAF2EA] group-hover:text-[#D4A373] transition-colors">
                      {service.name}
                    </h3>
                    <div className="font-serif text-xl tracking-wider text-[#D4A373] font-light shrink-0">
                      ₹{service.price}
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="flex items-center gap-1.5 text-xs text-[#7C907C] mb-3 font-sans uppercase tracking-wider">
                    <Clock className="w-3.5 h-3.5 text-[#D4A373]" />
                    <span>{service.durationMinutes} mins</span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[#A0B2A0] font-light leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6 font-sans">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-xs bg-[#0A0D0A] text-[#7C907C] border border-[#1F291F]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Button */}
                <button
                  onClick={() => onSelectServiceToBook(service)}
                  className="w-full py-3 rounded-sm bg-[#1A221A] hover:bg-[#D4A373] text-[#EAF2EA] hover:text-[#0A0D0A] border border-[#2B3B2B] hover:border-[#D4A373] text-xs font-sans font-medium tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Select & Schedule</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
