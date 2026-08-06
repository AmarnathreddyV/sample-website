import React, { useState } from 'react';
import { User, Phone, Sparkles, X, ChevronRight, CheckCircle2 } from 'lucide-react';
import { UserProfile, Appointment } from '../types';

interface InitialUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveProfile: (profile: UserProfile, isExisting: boolean, foundCount: number) => void;
  appointments: Appointment[];
  existingProfile?: UserProfile | null;
}

export const InitialUserModal: React.FC<InitialUserModalProps> = ({
  isOpen,
  onClose,
  onSaveProfile,
  appointments,
  existingProfile,
}) => {
  const [name, setName] = useState(existingProfile?.name || '');
  const [mobile, setMobile] = useState(existingProfile?.mobile || '');
  const [gender, setGender] = useState(existingProfile?.gender || 'Female');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobile.trim() || !name.trim()) return;

    const cleanInputDigits = mobile.replace(/\D/g, '');
    const matchingAppts = appointments.filter((appt) => {
      const apptDigits = appt.clientPhone.replace(/\D/g, '');
      return cleanInputDigits.length >= 4 && (apptDigits.includes(cleanInputDigits) || cleanInputDigits.includes(apptDigits));
    });

    const isExisting = matchingAppts.length > 0;
    
    // Use stored client name if existing
    const resolvedName = isExisting && matchingAppts[0]?.clientName ? matchingAppts[0].clientName : name.trim();
    const resolvedGender = isExisting && matchingAppts[0]?.clientGender ? matchingAppts[0].clientGender : gender;

    onSaveProfile(
      {
        name: resolvedName,
        mobile: mobile.trim(),
        gender: resolvedGender,
      },
      isExisting,
      matchingAppts.length
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in font-sans">
      <div className="relative bg-[#121712] rounded-sm max-w-md w-full overflow-hidden shadow-2xl border border-[#283528] my-auto">
        
        {/* Header Bar */}
        <div className="bg-[#0A0D0A] px-6 py-4 border-b border-[#243024] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D4A373]" />
            <h3 className="font-serif-display text-xl font-light uppercase tracking-tight text-[#EAF2EA]">
              Customer Verification
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#1B261B] text-[#EAF2EA] cursor-pointer border border-[#243024] transition"
            title="Continue as Guest"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4A373]">
              Identity & Appointment Check
            </span>
            <h4 className="font-serif-display text-2xl font-light text-[#EAF2EA]">
              Please Verify Your Details
            </h4>
            <p className="text-xs text-[#A0B2A0] font-light leading-relaxed">
              Enter your mobile number, name, and gender. If you are an existing customer, your past & upcoming appointments will be automatically fetched.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Mobile Number */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#C0D0C0] mb-1">
                Mobile Phone Number *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#7C907C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none placeholder-[#5C705C]"
                />
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#C0D0C0] mb-1">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#7C907C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Ananya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none placeholder-[#5C705C]"
                />
              </div>
            </div>

            {/* Gender */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#C0D0C0] mb-1">
                Gender *
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Female', 'Male', 'Other'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`py-2 px-3 rounded-sm text-xs font-medium uppercase tracking-wider border transition cursor-pointer ${
                      gender === g
                        ? 'bg-[#1B261B] border-[#D4A373] text-[#D4A373] font-semibold'
                        : 'bg-[#0A0D0A] border-[#243024] text-[#A0B2A0] hover:border-[#354635]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Actions */}
            <div className="pt-2 space-y-2">
              <button
                type="submit"
                className="w-full py-3 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#E2B588] transition cursor-pointer flex items-center justify-center gap-2 shadow-md"
              >
                <span>Verify & Check Appointments</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-sm bg-transparent border border-[#2B3B2B] text-[#A0B2A0] hover:text-[#EAF2EA] hover:bg-[#1B261B] text-xs font-medium uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Continue Browsing Services</span>
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

