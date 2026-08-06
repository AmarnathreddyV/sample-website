import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, Trash2, Download, AlertCircle, Sparkles, Phone, User, Search } from 'lucide-react';
import { Appointment, UserProfile } from '../types';

interface MyAppointmentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointments: Appointment[];
  onCancelAppointment: (id: string) => void;
  onOpenNewBooking: () => void;
  currentUserProfile?: UserProfile | null;
  onLoginWithPhone?: (phone: string) => void;
}

export const MyAppointmentsModal: React.FC<MyAppointmentsModalProps> = ({
  isOpen,
  onClose,
  appointments,
  onCancelAppointment,
  onOpenNewBooking,
  currentUserProfile,
  onLoginWithPhone,
}) => {
  const [searchPhone, setSearchPhone] = useState(currentUserProfile?.mobile || '');

  React.useEffect(() => {
    if (currentUserProfile?.mobile) {
      setSearchPhone(currentUserProfile.mobile);
    }
  }, [currentUserProfile]);

  if (!isOpen) return null;

  // Clean and match phone numbers
  const cleanPhone = (p: string) => p.replace(/\D/g, '');
  const activeSearchDigits = cleanPhone(searchPhone);

  const filteredAppointments = appointments.filter((appt) => {
    if (!activeSearchDigits) return true; // Show all if no filter entered
    const apptDigits = cleanPhone(appt.clientPhone);
    return apptDigits.includes(activeSearchDigits) || activeSearchDigits.includes(apptDigits);
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onLoginWithPhone && searchPhone.trim()) {
      onLoginWithPhone(searchPhone.trim());
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in font-sans">
      <div className="relative bg-[#121712] rounded-sm max-w-xl w-full overflow-hidden shadow-2xl border border-[#283528] my-auto">
        
        {/* Header */}
        <div className="bg-[#0A0D0A] px-6 py-4 border-b border-[#243024] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#1B261B] text-[#D4A373] flex items-center justify-center border border-[#2A3B2A]">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-display text-xl font-light uppercase tracking-tight text-[#EAF2EA]">
                My Scheduled Appointments
              </h3>
              <p className="text-[11px] text-[#7C907C]">Bloom Theory • Client Portal</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#1B261B] text-[#EAF2EA] transition cursor-pointer border border-[#243024]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Number Search / Login Bar */}
        <div className="bg-[#0e130e] p-4 border-b border-[#243024]">
          <form onSubmit={handleSearchSubmit} className="space-y-2">
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#D4A373] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" />
              Find Appointments by Mobile Number:
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="tel"
                  placeholder="Enter 10-digit mobile number..."
                  value={searchPhone}
                  onChange={(e) => setSearchPhone(e.target.value)}
                  className="w-full pl-3.5 pr-3.5 py-2 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none placeholder-[#5C705C]"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-sm bg-[#1B261B] text-[#D4A373] border border-[#2A3B2A] text-xs font-semibold uppercase tracking-wider hover:bg-[#253525] transition cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search</span>
              </button>
            </div>

            {currentUserProfile && (
              <div className="flex items-center justify-between text-[11px] text-[#A0B2A0] pt-1">
                <span>
                  Logged in as: <strong className="text-[#EAF2EA]">{currentUserProfile.name}</strong> ({currentUserProfile.gender})
                </span>
                <span className="text-[#D4A373] font-semibold">{currentUserProfile.mobile}</span>
              </div>
            )}
          </form>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
          {filteredAppointments.length === 0 ? (
            <div className="text-center py-10 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#1B261B] text-[#D4A373] flex items-center justify-center mx-auto border border-[#2A3B2A]">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-serif-display text-xl text-[#EAF2EA]">No Appointments Found</h4>
              <p className="text-xs text-[#7C907C] max-w-xs mx-auto">
                {searchPhone
                  ? `No bookings registered under mobile number ${searchPhone}. Select a service below to schedule your appointment.`
                  : 'Select your favorite treatments and book your spot in our real-time calendar.'}
              </p>
              <button
                onClick={() => {
                  onClose();
                  onOpenNewBooking();
                }}
                className="mt-2 px-6 py-2.5 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-wider hover:bg-[#E2B588] transition cursor-pointer shadow-md"
              >
                Schedule Appointment Now
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAppointments.map((appt) => (
                <div
                  key={appt.id}
                  className="bg-[#0A0D0A] p-5 rounded-sm border border-[#263326] shadow-xs space-y-3 relative"
                >
                  <div className="flex justify-between items-start border-b border-[#243024] pb-2.5">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4A373]">
                        Ref: {appt.bookingRef}
                      </span>
                      <h4 className="font-serif-display text-lg font-light text-[#EAF2EA]">
                        {appt.services.map((s) => s.name).join(', ')}
                      </h4>
                    </div>
                    <span className="text-[10px] bg-[#1B261B] text-[#90B590] border border-[#2A3B2A] font-bold px-2.5 py-1 rounded-full">
                      {appt.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-[#A0B2A0]">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#D4A373]" />
                      <span>{appt.date} at {appt.timeSlot}</span>
                    </div>
                    <div>
                      <strong className="text-[#EAF2EA]">Artist:</strong> {appt.specialist.name}
                    </div>
                    <div>
                      <strong className="text-[#EAF2EA]">Client:</strong> {appt.clientName}
                    </div>
                    <div>
                      <strong className="text-[#EAF2EA]">Mobile:</strong> {appt.clientPhone}
                    </div>
                    <div className="col-span-2 flex items-center gap-1.5 text-[11px] text-[#7C907C]">
                      <MapPin className="w-3.5 h-3.5 text-[#D4A373]" />
                      <span>142 Magnolia Ave, Suite B, Floral District</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#243024] flex items-center justify-between gap-2">
                    <span className="font-serif-display text-lg font-light text-[#D4A373]">
                      ₹{appt.totalAmount}
                    </span>

                    <button
                      onClick={() => onCancelAppointment(appt.id)}
                      className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 font-medium transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Cancel Appointment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-[#0A0D0A] px-6 py-4 border-t border-[#243024] text-center">
          <button
            onClick={() => {
              onClose();
              onOpenNewBooking();
            }}
            className="w-full py-3 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-wider hover:bg-[#E2B588] transition cursor-pointer"
          >
            + Book Another Appointment
          </button>
        </div>

      </div>
    </div>
  );
};
