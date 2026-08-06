import React, { useState } from 'react';
import { X, Sparkles, Check, ArrowRight, Flower2, RefreshCw } from 'lucide-react';
import { SERVICES_DATA } from '../data/salonData';
import { Service } from '../types';

interface BeautyQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectServiceToBook: (service: Service) => void;
}

export const BeautyQuizModal: React.FC<BeautyQuizModalProps> = ({
  isOpen,
  onClose,
  onSelectServiceToBook,
}) => {
  const [step, setStep] = useState<number>(1);
  const [goal, setGoal] = useState<'Hair' | 'Skin' | 'Nails' | 'Full Glow'>('Hair');
  const [vibe, setVibe] = useState<'Natural Organic' | 'Glam Transformation' | 'Relaxing Spa'>(
    'Natural Organic'
  );
  const [recommendedService, setRecommendedService] = useState<Service | null>(null);

  if (!isOpen) return null;

  const handleCalculateRecommendation = () => {
    let matches = SERVICES_DATA;
    if (goal === 'Hair') {
      matches = SERVICES_DATA.filter((s) => s.category === 'Hair');
    } else if (goal === 'Skin') {
      matches = SERVICES_DATA.filter((s) => s.category === 'Skin');
    } else if (goal === 'Nails') {
      matches = SERVICES_DATA.filter((s) => s.category === 'Nails');
    } else {
      matches = SERVICES_DATA.filter((s) => s.category === 'Bridal' || s.isPopular);
    }

    const recommended = matches[0] || SERVICES_DATA[0];
    setRecommendedService(recommended);
    setStep(3);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in font-sans">
      <div className="relative bg-[#121712] rounded-sm max-w-lg w-full overflow-hidden shadow-2xl border border-[#283528] my-auto">
        
        {/* Header */}
        <div className="bg-[#0A0D0A] px-6 py-4 border-b border-[#243024] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D4A373]" />
            <h3 className="font-serif-display text-xl font-light uppercase tracking-tight text-[#EAF2EA]">
              Find Your Bloom Consultation Quiz
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#1B261B] text-[#EAF2EA] cursor-pointer border border-[#243024]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4A373]">
                  Step 1 of 2
                </span>
                <h4 className="font-serif-display text-2xl font-light text-[#EAF2EA] mt-1">
                  What is your primary beauty focus today?
                </h4>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: 'Hair & Balayage', val: 'Hair', icon: '💇‍♀️' },
                  { name: 'Dewy Skin & Facials', val: 'Skin', icon: '✨' },
                  { name: 'Pressed Flower Nails', val: 'Nails', icon: '💅' },
                  { name: 'Full Bridal/Glow', val: 'Full Glow', icon: '👑' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    onClick={() => setGoal(opt.val as any)}
                    className={`p-4 rounded-sm border text-left transition cursor-pointer ${
                      goal === opt.val
                        ? 'bg-[#161F16] border-[#D4A373] ring-1 ring-[#D4A373] shadow-sm'
                        : 'bg-[#0A0D0A] border-[#243024] hover:border-[#354635]'
                    }`}
                  >
                    <div className="text-2xl mb-1">{opt.icon}</div>
                    <div className="text-xs font-semibold text-[#EAF2EA]">{opt.name}</div>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full py-3 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-wider hover:bg-[#E2B588] transition cursor-pointer"
              >
                Next Step →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4A373]">
                  Step 2 of 2
                </span>
                <h4 className="font-serif-display text-2xl font-light text-[#EAF2EA] mt-1">
                  What vibe or result are you seeking?
                </h4>
              </div>

              <div className="space-y-2.5">
                {[
                  'Natural Organic & Low Maintenance',
                  'Glam Transformation for Event',
                  'Relaxing Spa & Stress Relief',
                ].map((v) => (
                  <button
                    key={v}
                    onClick={() => setVibe(v as any)}
                    className={`w-full p-3.5 rounded-sm border text-left text-xs font-semibold transition cursor-pointer ${
                      vibe === v
                        ? 'bg-[#161F16] border-[#D4A373] ring-1 ring-[#D4A373] shadow-sm text-[#D4A373]'
                        : 'bg-[#0A0D0A] border-[#243024] hover:border-[#354635] text-[#EAF2EA]'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setStep(1)}
                  className="w-1/3 py-3 rounded-sm border border-[#2B3B2B] text-xs font-medium uppercase tracking-wider text-[#EAF2EA] hover:bg-[#1B261B] transition cursor-pointer"
                >
                  Back
                </button>
                <button
                  onClick={handleCalculateRecommendation}
                  className="w-2/3 py-3 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-wider hover:bg-[#E2B588] transition cursor-pointer shadow-md"
                >
                  Get My Recommendation
                </button>
              </div>
            </div>
          )}

          {step === 3 && recommendedService && (
            <div className="text-center space-y-4 animate-in zoom-in-95">
              <div className="w-12 h-12 rounded-full bg-[#1B261B] text-[#D4A373] flex items-center justify-center mx-auto border border-[#2A3B2A]">
                <Flower2 className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4A373]">
                  Your Personal Match
                </span>
                <h4 className="font-serif-display text-2xl font-light text-[#EAF2EA] mt-1">
                  {recommendedService.name}
                </h4>
                <p className="text-xs text-[#A0B2A0] max-w-xs mx-auto mt-2">
                  {recommendedService.description}
                </p>
              </div>

              <div className="p-4 rounded-sm bg-[#0A0D0A] border border-[#2A3B2A] text-left text-xs space-y-1">
                <div className="flex justify-between font-bold text-[#EAF2EA]">
                  <span>Price: ${recommendedService.price}</span>
                  <span>Duration: {recommendedService.durationMinutes} mins</span>
                </div>
                <div className="text-[11px] text-[#D4A373]">
                  Match: 98% based on your {goal} and {vibe} preference.
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onSelectServiceToBook(recommendedService);
                  }}
                  className="w-full py-3.5 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-wider hover:bg-[#E2B588] transition cursor-pointer shadow-md"
                >
                  Book Recommended Service
                </button>

                <button
                  onClick={() => setStep(1)}
                  className="text-xs text-[#7C907C] underline font-medium cursor-pointer hover:text-[#EAF2EA]"
                >
                  Retake Consultation Quiz
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
