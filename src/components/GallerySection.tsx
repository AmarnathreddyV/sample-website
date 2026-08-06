import React, { useState } from 'react';
import { GALLERY_DATA } from '../data/salonData';
import { GalleryItem, ServiceCategory } from '../types';
import { Sparkles, Maximize2, X, ArrowRight, Flower2, RefreshCw } from 'lucide-react';

interface GallerySectionProps {
  onBookCategory: (category: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onBookCategory }) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'All'>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  
  // Before & After Interactive Slider state (percentage 0 to 100)
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isBeforeAfterModal, setIsBeforeAfterModal] = useState<boolean>(false);

  const categories: (ServiceCategory | 'All')[] = [
    'All',
    'Hair',
    'Nails',
    'Skin',
    'Lash & Brow',
    'Bridal',
  ];

  const filteredItems = GALLERY_DATA.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  const beforeAfterItem = GALLERY_DATA.find((item) => item.beforeAfterImg);

  return (
    <section id="gallery" className="py-20 bg-[#0A0D0A] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 font-sans">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141B14] text-[#C0D0C0] text-xs uppercase tracking-widest border border-[#2B3B2B]">
            <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>Botanical Lookbook & Portfolio</span>
          </div>

          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter uppercase text-[#EAF2EA]">
            The Bloom Gallery
          </h2>

          <p className="text-sm sm:text-base text-[#A0B2A0] font-light leading-relaxed">
            Real client transformations handcrafted in our boutique studio — featuring dimensional balayage, real dried flower nails, and holistic dewy skin treatments.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-sm text-xs font-medium uppercase tracking-widest transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#D4A373] text-[#0A0D0A] font-semibold shadow-sm'
                    : 'bg-[#121712] text-[#A0B2A0] border border-[#243024] hover:border-[#354635]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className={`group relative overflow-hidden bg-[#121712] border border-[#243024] shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer aspect-4/3 sm:aspect-square ${
                idx % 3 === 0
                  ? 'rounded-t-full'
                  : idx % 3 === 1
                  ? 'rounded-tr-[80px]'
                  : 'rounded-sm'
              }`}
            >
              {/* Photo */}
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />

              {/* Gradient Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D0A]/95 via-[#0A0D0A]/60 to-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-[#EAF2EA] font-sans">
                
                {/* Category & Tags */}
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[9px] uppercase font-medium tracking-widest text-[#0A0D0A] bg-[#D4A373] px-2.5 py-0.5 rounded-xs font-bold">
                    {item.category}
                  </span>
                  {item.beforeAfterImg && (
                    <span className="text-[9px] uppercase font-medium text-[#D4A373] bg-black/80 px-2.5 py-0.5 rounded-xs flex items-center gap-1 tracking-wider border border-[#D4A373]/30">
                      <RefreshCw className="w-2.5 h-2.5" /> Before & After
                    </span>
                  )}
                </div>

                <h3 className="font-serif-display text-2xl font-light text-[#EAF2EA] mb-1">
                  {item.title}
                </h3>

                <p className="text-xs text-[#A0B2A0] line-clamp-2 mb-3 font-light">
                  {item.description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-[#243024] text-xs">
                  <span className="text-[#D4A373] font-medium uppercase tracking-wider text-[10px]">Artist: {item.specialistName}</span>
                  <span className="flex items-center gap-1 text-[#EAF2EA] font-medium uppercase tracking-wider text-[10px] group-hover:translate-x-1 transition-transform">
                    View Look <Maximize2 className="w-3.5 h-3.5 text-[#D4A373]" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Feature: Before & After Interactive Slider Banner */}
        {beforeAfterItem && (
          <div className="bg-[#121712] rounded-sm p-8 lg:p-12 border border-[#263326] shadow-sm relative overflow-hidden font-sans">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-5 space-y-4 text-center lg:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1B261B] text-[#D4A373] text-[10px] font-medium uppercase tracking-widest border border-[#2D3C2D]">
                  <RefreshCw className="w-3.5 h-3.5" />
                  Interactive Transformation
                </div>

                <h3 className="font-serif-display text-3xl lg:text-4xl font-light uppercase tracking-tight text-[#EAF2EA]">
                  See the Pearlescent Balayage Transformation
                </h3>

                <p className="text-sm text-[#A0B2A0] font-light leading-relaxed">
                  Drag the slider below to witness how our non-toxic ammonia-free glaze restores multidimensional brilliance while protecting hair fiber strength.
                </p>

                <button
                  onClick={() => onBookCategory('Hair')}
                  className="px-6 py-3 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-[0.2em] shadow-md hover:bg-[#E2B588] transition flex items-center justify-center lg:justify-start gap-2 mx-auto lg:mx-0 cursor-pointer"
                >
                  <Flower2 className="w-4 h-4 text-[#0A0D0A]" />
                  Book Hair Transformation
                </button>
              </div>

              {/* Slider Box */}
              <div className="lg:col-span-7">
                <div
                  className="relative w-full h-[320px] sm:h-[380px] rounded-sm overflow-hidden shadow-xl border-2 border-[#D4A373]/40 select-none cursor-ew-resize"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
                    setSliderPos((x / rect.width) * 100);
                  }}
                  onTouchMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const touch = e.touches[0];
                    const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
                    setSliderPos((x / rect.width) * 100);
                  }}
                >
                  {/* After Image (Full background) */}
                  <img
                    src={beforeAfterItem.beforeAfterImg!.after}
                    alt="After Transformation"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <span className="absolute bottom-4 right-4 bg-[#0A0D0A]/90 backdrop-blur-md text-[#D4A373] text-[10px] px-3 py-1 rounded-xs uppercase tracking-widest font-bold z-10 border border-[#D4A373]/30">
                    After
                  </span>

                  {/* Before Image (Clipped overlay) */}
                  <div
                    className="absolute inset-y-0 left-0 overflow-hidden"
                    style={{ width: `${sliderPos}%` }}
                  >
                    <img
                      src={beforeAfterItem.beforeAfterImg!.before}
                      alt="Before Transformation"
                      referrerPolicy="no-referrer"
                      className="absolute inset-y-0 left-0 max-w-none h-full object-cover"
                      style={{ width: '100%' }}
                    />
                    <span className="absolute bottom-4 left-4 bg-[#0A0D0A]/90 backdrop-blur-md text-[#EAF2EA] text-[10px] px-3 py-1 rounded-xs uppercase tracking-widest font-medium z-10 border border-[#243024]">
                      Before
                    </span>
                  </div>

                  {/* Slider Divider Line */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-[#D4A373] shadow-lg pointer-events-none"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="w-8 h-8 rounded-full bg-[#0A0D0A] text-[#D4A373] shadow-md -ml-3.5 top-1/2 -translate-y-1/2 absolute flex items-center justify-center text-xs font-bold border border-[#D4A373]">
                      ↔
                    </div>
                  </div>
                </div>
                <p className="text-center text-[10px] uppercase tracking-widest text-[#7C907C] mt-2 italic font-sans">
                  Drag left or right to compare Before vs. After
                </p>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in">
          <div className="relative bg-[#121712] rounded-sm max-w-3xl w-full overflow-hidden shadow-2xl border border-[#283528]">
            
            {/* Close Button */}
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#1A221A] text-[#EAF2EA] hover:bg-[#D4A373] hover:text-[#0A0D0A] transition cursor-pointer border border-[#2B3B2B]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-72 md:h-auto bg-[#0A0D0A] relative">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6 font-sans">
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-medium tracking-[0.2em] text-[#7C907C]">
                    {activeItem.category} Portfolio
                  </span>

                  <h3 className="font-serif-display text-3xl font-light text-[#EAF2EA] uppercase tracking-tight">
                    {activeItem.title}
                  </h3>

                  <p className="text-xs text-[#A0B2A0] font-light leading-relaxed">
                    {activeItem.description}
                  </p>

                  <div className="p-3.5 rounded-sm bg-[#0A0D0A] border border-[#243024] text-xs text-[#A0B2A0] space-y-1">
                    <div>
                      <strong className="text-[#D4A373] uppercase text-[10px] tracking-wider">Created By:</strong> {activeItem.specialistName}
                    </div>
                    <div>
                      <strong className="text-[#D4A373] uppercase text-[10px] tracking-wider">Key Tags:</strong> {activeItem.tags.join(', ')}
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      const cat = activeItem.category === 'All' ? 'Hair' : activeItem.category;
                      setActiveItem(null);
                      onBookCategory(cat);
                    }}
                    className="w-full py-3.5 rounded-sm bg-[#D4A373] hover:bg-[#E2B588] text-[#0A0D0A] text-xs font-semibold uppercase tracking-[0.2em] shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Book Service for This Look</span>
                    <ArrowRight className="w-4 h-4 text-[#0A0D0A]" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
