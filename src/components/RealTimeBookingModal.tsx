import React, { useState, useMemo } from 'react';
import {
  X,
  Calendar as CalendarIcon,
  Clock,
  User,
  Check,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Flower2,
  CheckCircle2,
  Download,
  Coffee,
  ShieldAlert,
} from 'lucide-react';
import { SERVICES_DATA, SPECIALISTS_DATA } from '../data/salonData';
import { Service, Specialist, Appointment, TimeSlot, UserProfile } from '../types';

interface RealTimeBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
  preselectedCategory?: string;
  onBookingConfirmed: (appointment: Appointment) => void;
  userProfile?: UserProfile | null;
}

export const RealTimeBookingModal: React.FC<RealTimeBookingModalProps> = ({
  isOpen,
  onClose,
  preselectedServiceId,
  preselectedCategory,
  onBookingConfirmed,
  userProfile,
}) => {
  // Booking Wizard Step: 1 = Services, 2 = Specialist, 3 = Date & Time, 4 = Details, 5 = Confirmation
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Selected state
  const [selectedServices, setSelectedServices] = useState<Service[]>(() => {
    if (preselectedServiceId) {
      const found = SERVICES_DATA.find((s) => s.id === preselectedServiceId);
      return found ? [found] : [SERVICES_DATA[0]];
    }
    if (preselectedCategory) {
      const found = SERVICES_DATA.find((s) => s.category === preselectedCategory);
      return found ? [found] : [SERVICES_DATA[0]];
    }
    return [SERVICES_DATA[0]];
  });

  const [selectedSpecialist, setSelectedSpecialist] = useState<Specialist | null>(
    SPECIALISTS_DATA[0]
  );

  // Calendar Date State (default tomorrow)
  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow;
  });

  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('10:30 AM');

  // Client Details
  const [clientName, setClientName] = useState(userProfile?.name || '');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState(userProfile?.mobile || '');
  const [clientGender, setClientGender] = useState(userProfile?.gender || 'Female');
  const [beverage, setBeverage] = useState('Organic Rose Lavender Tea');
  const [notes, setNotes] = useState('');

  // Email sending status state
  const [mailStatus, setMailStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  // Update client state if userProfile changes
  React.useEffect(() => {
    if (userProfile) {
      if (userProfile.name && !clientName) setClientName(userProfile.name);
      if (userProfile.mobile && !clientPhone) setClientPhone(userProfile.mobile);
      if (userProfile.gender) setClientGender(userProfile.gender);
    }
  }, [userProfile]);

  // Final confirmed appointment object
  const [confirmedAppt, setConfirmedAppt] = useState<Appointment | null>(null);

  // Calculate totals
  const totalAmount = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.price, 0),
    [selectedServices]
  );
  const totalDuration = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.durationMinutes, 0),
    [selectedServices]
  );

  // Generate dynamic time slots for selected date & specialist
  const timeSlots = useMemo<TimeSlot[]>(() => {
    const slots = [
      { time: '09:00 AM', period: 'Morning', available: true },
      { time: '10:00 AM', period: 'Morning', available: true },
      { time: '11:15 AM', period: 'Morning', available: false },
      { time: '12:30 PM', period: 'Afternoon', available: true },
      { time: '01:45 PM', period: 'Afternoon', available: true },
      { time: '03:00 PM', period: 'Afternoon', available: true },
      { time: '04:15 PM', period: 'Evening', available: true },
      { time: '05:30 PM', period: 'Evening', available: true },
      { time: '06:15 PM', period: 'Evening', available: false },
    ] as TimeSlot[];

    // Deterministic pseudo-random variation based on selected date day
    const day = selectedDate.getDate();
    return slots.map((s, idx) => ({
      ...s,
      available: (day + idx) % 5 !== 0, // mock real-time availability shift
    }));
  }, [selectedDate, selectedSpecialist]);

  if (!isOpen) return null;

  // Toggle service selection
  const toggleService = (service: Service) => {
    if (selectedServices.some((s) => s.id === service.id)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s.id !== service.id));
      }
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  // Calendar Helper functions
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    return { daysInMonth, firstDay, year, month };
  };

  const calendarData = getDaysInMonth(currentMonth);

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  // Final submission
  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone) return;

    const formattedDate = selectedDate.toISOString().split('T')[0];
    const emailToUse = clientEmail.trim() || `${clientPhone}@client.bloomtheory.in`;

    const newAppointment: Appointment = {
      id: 'apt_' + Date.now(),
      bookingRef: 'BT-' + Math.floor(1000 + Math.random() * 9000),
      clientName,
      clientEmail: emailToUse,
      clientPhone,
      clientGender,
      services: selectedServices,
      specialist: selectedSpecialist || SPECIALISTS_DATA[0],
      date: formattedDate,
      timeSlot: selectedTimeSlot,
      totalAmount,
      totalDuration,
      beveragePreference: beverage,
      notes,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    setConfirmedAppt(newAppointment);
    onBookingConfirmed(newAppointment);
    setCurrentStep(5);

    // Direct background mail dispatch with title "Customer Details"
    setMailStatus('sending');
    try {
      const resp = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          clientName: newAppointment.clientName,
          clientPhone: newAppointment.clientPhone,
          clientGender: newAppointment.clientGender || 'Female',
          clientEmail: newAppointment.clientEmail,
          bookingRef: newAppointment.bookingRef,
          services: newAppointment.services,
          specialistName: newAppointment.specialist.name,
          date: newAppointment.date,
          timeSlot: newAppointment.timeSlot,
          beveragePreference: newAppointment.beveragePreference,
          totalAmount: newAppointment.totalAmount,
          notes: newAppointment.notes,
        }),
      });

      const data = await resp.json();
      if (data.success) {
        setMailStatus('sent');
        console.log('[DIRECT MAIL DISPATCH SUCCESS]', data);
      } else {
        setMailStatus('error');
        console.error('[DIRECT MAIL DISPATCH SERVER ERROR]', data);
      }
    } catch (err) {
      setMailStatus('error');
      console.error('[DIRECT MAIL DISPATCH NETWORK ERROR]', err);
    }
  };

  const constructEmailContent = (appt: Appointment) => {
    const subject = `Bloom Theory Booking Confirmation [Ref: ${appt.bookingRef}] - ${appt.clientName}`;
    const body = `Hello Bloom Theory Team,\n\nHere are the client and appointment details for the new salon booking:\n\nCLIENT DETAILS:\n---------------\n• Full Name: ${appt.clientName}\n• Mobile Phone: ${appt.clientPhone}\n• Gender: ${appt.clientGender || 'Female'}\n• Email: ${appt.clientEmail}\n\nAPPOINTMENT DETAILS:\n--------------------\n• Booking Ref: ${appt.bookingRef}\n• Date: ${appt.date}\n• Time Slot: ${appt.timeSlot}\n• Specialist: ${appt.specialist.name}\n• Selected Services: ${appt.services.map((s) => `${s.name} (₹${s.price})`).join(', ')}\n• Welcome Beverage: ${appt.beveragePreference}\n• Total Amount Payable: ₹${appt.totalAmount}\n• Status: ${appt.status}\n\nSent from Bloom Theory Web Client Portal.`;
    return { subject, body };
  };

  const handleSendViaGmail = () => {
    if (!confirmedAppt) return;
    const { subject, body } = constructEmailContent(confirmedAppt);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=amarnath.vija@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, '_blank');
  };

  const handleSendViaMailto = () => {
    if (!confirmedAppt) return;
    const { subject, body } = constructEmailContent(confirmedAppt);
    const mailtoUrl = `mailto:amarnath.vija@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  const handleCopyEmailText = () => {
    if (!confirmedAppt) return;
    const { subject, body } = constructEmailContent(confirmedAppt);
    const fullText = `To: amarnath.vija@gmail.com\nSubject: ${subject}\n\n${body}`;
    navigator.clipboard.writeText(fullText);
    alert('Email details copied to clipboard! You can paste and send it directly.');
  };

  // ICS Calendar Download Helper
  const downloadIcs = () => {
    if (!confirmedAppt) return;
    const icsData = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Bloom Theory Salon//Appointment//EN
BEGIN:VEVENT
SUMMARY:Bloom Theory Salon Appointment (${confirmedAppt.services.map((s) => s.name).join(', ')})
DESCRIPTION:Specialist: ${confirmedAppt.specialist.name}\\nBooking Ref: ${confirmedAppt.bookingRef}\\nBeverage: ${confirmedAppt.beveragePreference}
LOCATION:142 Magnolia Avenue, Suite B, Floral District
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `BloomTheory_${confirmedAppt.bookingRef}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in font-sans">
      <div className="relative bg-[#121712] rounded-sm max-w-2xl w-full overflow-hidden shadow-2xl border border-[#283528] my-auto">
        
        {/* Header Bar */}
        <div className="bg-[#0A0D0A] px-6 py-4 border-b border-[#243024] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#141B14] text-[#D4A373] border border-[#243024] flex items-center justify-center">
              <Flower2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-display text-2xl font-light uppercase tracking-tight text-[#EAF2EA] leading-tight">
                Online Appointment Scheduler
              </h3>
              <p className="text-[10px] uppercase tracking-widest text-[#7C907C]">Bloom Theory • Real-Time Calendar</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#1B261B] text-[#EAF2EA] transition cursor-pointer border border-[#243024]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Stepper Bar (if not confirmed step) */}
        {currentStep < 5 && (
          <div className="bg-[#0A0D0A] px-6 py-3 border-b border-[#243024] flex items-center justify-between text-xs font-medium text-[#7C907C] uppercase tracking-wider">
            <div className="flex items-center gap-1.5">
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  currentStep >= 1 ? 'bg-[#D4A373] text-[#0A0D0A]' : 'bg-[#1B261B] text-[#5C705C]'
                }`}
              >
                1
              </span>
              <span className={currentStep === 1 ? 'text-[#EAF2EA] font-bold' : ''}>Services</span>
            </div>

            <ChevronRight className="w-3.5 h-3.5 text-[#354635]" />

            <div className="flex items-center gap-1.5">
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  currentStep >= 2 ? 'bg-[#D4A373] text-[#0A0D0A]' : 'bg-[#1B261B] text-[#5C705C]'
                }`}
              >
                2
              </span>
              <span className={currentStep === 2 ? 'text-[#EAF2EA] font-bold' : ''}>Artist</span>
            </div>

            <ChevronRight className="w-3.5 h-3.5 text-[#354635]" />

            <div className="flex items-center gap-1.5">
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  currentStep >= 3 ? 'bg-[#D4A373] text-[#0A0D0A]' : 'bg-[#1B261B] text-[#5C705C]'
                }`}
              >
                3
              </span>
              <span className={currentStep === 3 ? 'text-[#EAF2EA] font-bold' : ''}>
                Date & Slot
              </span>
            </div>

            <ChevronRight className="w-3.5 h-3.5 text-[#354635]" />

            <div className="flex items-center gap-1.5">
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  currentStep >= 4 ? 'bg-[#D4A373] text-[#0A0D0A]' : 'bg-[#1B261B] text-[#5C705C]'
                }`}
              >
                4
              </span>
              <span className={currentStep === 4 ? 'text-[#EAF2EA] font-bold' : ''}>Details</span>
            </div>
          </div>
        )}

        {/* Modal Body Content */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
          
          {/* STEP 1: Select Services & Add-ons */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <h4 className="font-serif-display text-3xl font-light uppercase tracking-tight text-[#EAF2EA]">
                  Select Your Beauty Treatments
                </h4>
                <p className="text-xs text-[#7C907C]">
                  Choose your main service or stack multiple rituals together.
                </p>
              </div>

              <div className="space-y-3">
                {SERVICES_DATA.map((service) => {
                  const isSelected = selectedServices.some((s) => s.id === service.id);
                  return (
                    <div
                      key={service.id}
                      onClick={() => toggleService(service)}
                      className={`p-4 rounded-sm border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        isSelected
                          ? 'bg-[#161F16] border-[#D4A373] shadow-md ring-1 ring-[#D4A373]'
                          : 'bg-[#0A0D0A] border-[#243024] hover:border-[#354635]'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-serif-display text-xl font-light text-[#EAF2EA]">
                            {service.name}
                          </span>
                          {service.isOrganic && (
                            <span className="text-[9px] uppercase tracking-wider bg-[#1B261B] text-[#90B590] border border-[#2A3B2A] px-2 py-0.5 rounded-xs font-medium">
                              Organic
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#A0B2A0] line-clamp-1">
                          {service.description}
                        </p>
                        <div className="flex items-center gap-3 text-[10px] text-[#7C907C] uppercase tracking-wider">
                          <span>⏱ {service.durationMinutes} mins</span>
                          <span>•</span>
                          <span>Category: {service.category}</span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="font-serif-display text-2xl font-light text-[#D4A373]">
                          ₹{service.price}
                        </div>
                        <div
                          className={`w-6 h-6 rounded-xs mt-1.5 flex items-center justify-center text-xs ml-auto ${
                            isSelected
                              ? 'bg-[#D4A373] text-[#0A0D0A] font-bold'
                              : 'border border-[#243024] text-transparent'
                          }`}
                        >
                          ✓
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Total Summary Footer Bar */}
              <div className="pt-4 border-t border-[#243024] flex items-center justify-between">
                <div>
                  <div className="text-xs text-[#7C907C] uppercase tracking-wider">
                    {selectedServices.length} Service(s) Selected • {totalDuration} mins
                  </div>
                  <div className="font-serif-display text-3xl font-light text-[#EAF2EA]">
                    ₹{totalAmount}
                  </div>
                </div>

                <button
                  onClick={() => setCurrentStep(2)}
                  className="px-6 py-3 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#E2B588] transition flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Choose Artist</span>
                  <ChevronRight className="w-4 h-4 text-[#0A0D0A]" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Choose Specialist */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <h4 className="font-serif-display text-3xl font-light uppercase tracking-tight text-[#EAF2EA]">
                  Select Your Preferred Artist
                </h4>
                <p className="text-xs text-[#7C907C]">
                  Select an expert master stylist or choose any available specialist for fastest availability.
                </p>
              </div>

              {/* First Available Option */}
              <div
                onClick={() => setSelectedSpecialist(SPECIALISTS_DATA[0])}
                className={`p-4 rounded-sm border transition cursor-pointer flex items-center gap-4 ${
                  selectedSpecialist === SPECIALISTS_DATA[0]
                    ? 'bg-[#161F16] border-[#D4A373] shadow-md ring-1 ring-[#D4A373]'
                    : 'bg-[#0A0D0A] border-[#243024] hover:border-[#354635]'
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-[#1B261B] text-[#D4A373] flex items-center justify-center font-bold text-lg border border-[#2A3B2A]">
                  ✨
                </div>
                <div>
                  <h5 className="font-serif-display text-xl font-light uppercase tracking-tight text-[#EAF2EA]">
                    First Available Master Artist
                  </h5>
                  <p className="text-xs text-[#A0B2A0]">
                    Guarantees the widest selection of date & time slots.
                  </p>
                </div>
              </div>

              {/* Specialist List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SPECIALISTS_DATA.map((sp) => {
                  const isSelected = selectedSpecialist?.id === sp.id;
                  return (
                    <div
                      key={sp.id}
                      onClick={() => setSelectedSpecialist(sp)}
                      className={`p-3.5 rounded-sm border transition cursor-pointer flex items-center gap-3 ${
                        isSelected
                          ? 'bg-[#161F16] border-[#D4A373] shadow-md ring-1 ring-[#D4A373]'
                          : 'bg-[#0A0D0A] border-[#243024] hover:border-[#354635]'
                      }`}
                    >
                      <img
                        src={sp.photoUrl}
                        alt={sp.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-t-full object-cover border border-[#D4A373]/30 opacity-90"
                      />
                      <div className="space-y-0.5">
                        <div className="text-sm font-semibold text-[#EAF2EA]">{sp.name}</div>
                        <div className="text-[10px] text-[#D4A373] uppercase tracking-wider font-medium">{sp.title}</div>
                        <div className="text-[10px] text-[#7C907C]">
                          ★ {sp.rating} ({sp.reviewCount} reviews)
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Navigation Bar */}
              <div className="pt-4 border-t border-[#243024] flex items-center justify-between">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-5 py-2.5 rounded-sm border border-[#2B3B2B] text-xs font-medium uppercase tracking-wider text-[#EAF2EA] hover:bg-[#1B261B] transition cursor-pointer"
                >
                  ← Back
                </button>

                <button
                  onClick={() => setCurrentStep(3)}
                  className="px-6 py-3 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#E2B588] transition flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Select Date & Time</span>
                  <ChevronRight className="w-4 h-4 text-[#0A0D0A]" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Real-Time Interactive Calendar & Time Slots */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h4 className="font-serif-display text-2xl text-[#EAF2EA]">
                  Select Date & Available Time Slot
                </h4>
                <p className="text-xs text-[#A0B2A0]">
                  Showing real-time availability for{' '}
                  <span className="font-semibold text-[#D4A373]">
                    {selectedSpecialist?.name || 'First Available Artist'}
                  </span>
                </p>
              </div>

              {/* Calendar Grid */}
              <div className="bg-[#0A0D0A] p-4 rounded-sm border border-[#243024] shadow-xs">
                
                {/* Month Selector */}
                <div className="flex items-center justify-between mb-4">
                  <button
                    onClick={prevMonth}
                    className="p-1.5 rounded-sm hover:bg-[#1B261B] text-[#EAF2EA] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="font-serif-display text-lg font-bold text-[#EAF2EA]">
                    {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
                  </span>
                  <button
                    onClick={nextMonth}
                    className="p-1.5 rounded-sm hover:bg-[#1B261B] text-[#EAF2EA] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Day Headers */}
                <div className="grid grid-cols-7 text-center text-[11px] font-bold text-[#D4A373] uppercase mb-2">
                  <span>Sun</span>
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                </div>

                {/* Days Grid */}
                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                  {/* Empty cells for starting offset */}
                  {Array.from({ length: calendarData.firstDay }).map((_, i) => (
                    <div key={`empty_${i}`} className="h-9" />
                  ))}

                  {/* Day Buttons */}
                  {Array.from({ length: calendarData.daysInMonth }).map((_, i) => {
                    const dayNum = i + 1;
                    const dateObj = new Date(calendarData.year, calendarData.month, dayNum);
                    const isSelected =
                      selectedDate.getDate() === dayNum &&
                      selectedDate.getMonth() === calendarData.month &&
                      selectedDate.getFullYear() === calendarData.year;

                    const isPast = dateObj < new Date(new Date().setHours(0, 0, 0, 0));

                    return (
                      <button
                        key={`day_${dayNum}`}
                        disabled={isPast}
                        onClick={() => setSelectedDate(dateObj)}
                        className={`h-9 w-full rounded-xs flex items-center justify-center font-medium transition cursor-pointer ${
                          isPast
                            ? 'text-[#3B4D3B] cursor-not-allowed'
                            : isSelected
                            ? 'bg-[#D4A373] text-[#0A0D0A] font-bold shadow-md'
                            : 'hover:bg-[#1B261B] text-[#EAF2EA]'
                        }`}
                      >
                        {dayNum}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#EAF2EA] uppercase tracking-wider">
                    Available Slots for {selectedDate.toLocaleDateString('default', { month: 'short', day: 'numeric' })}:
                  </span>
                  <span className="text-[11px] text-[#D4A373] font-medium flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Real-Time Live Sync
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((slot) => {
                    const isSelected = selectedTimeSlot === slot.time;
                    return (
                      <button
                        key={slot.time}
                        disabled={!slot.available}
                        onClick={() => setSelectedTimeSlot(slot.time)}
                        className={`py-2.5 px-3 rounded-xs text-xs font-semibold transition border cursor-pointer ${
                          !slot.available
                            ? 'bg-[#141B14] text-[#4A5D4A] border-[#1F291F] cursor-not-allowed line-through'
                            : isSelected
                            ? 'bg-[#D4A373] text-[#0A0D0A] font-bold border-[#D4A373] shadow-sm'
                            : 'bg-[#0A0D0A] text-[#EAF2EA] border-[#243024] hover:border-[#D4A373]'
                        }`}
                      >
                        {slot.time}
                        {!slot.available && <span className="block text-[9px] no-underline">Booked</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation Bar */}
              <div className="pt-4 border-t border-[#243024] flex items-center justify-between">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-2.5 rounded-sm border border-[#2B3B2B] text-xs font-medium text-[#EAF2EA] hover:bg-[#1B261B] transition cursor-pointer uppercase tracking-wider"
                >
                  ← Back
                </button>

                <button
                  onClick={() => setCurrentStep(4)}
                  className="px-6 py-3 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-wider hover:bg-[#E2B588] transition flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Continue to Client Info</span>
                  <ChevronRight className="w-4 h-4 text-[#0A0D0A]" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Client Info & Custom Preferences */}
          {currentStep === 4 && (
            <form onSubmit={handleConfirmBooking} className="space-y-4">
              <div>
                <h4 className="font-serif-display text-2xl text-[#EAF2EA]">
                  Client Details & Amenities
                </h4>
                <p className="text-xs text-[#A0B2A0]">
                  Provide your contact details to receive booking SMS & calendar confirmation.
                </p>
              </div>

              {/* Selected Booking Summary Box */}
              <div className="p-4 rounded-sm bg-[#161F16] border border-[#2A3B2A] text-xs space-y-1.5">
                <div className="font-bold text-[#D4A373] uppercase tracking-wider">
                  Summary of Selected Booking:
                </div>
                <div className="flex justify-between text-[#A0B2A0]">
                  <span>Services:</span>
                  <span className="font-semibold text-[#EAF2EA]">
                    {selectedServices.map((s) => s.name).join(', ')}
                  </span>
                </div>
                <div className="flex justify-between text-[#A0B2A0]">
                  <span>Artist:</span>
                  <span className="font-semibold text-[#EAF2EA]">
                    {selectedSpecialist?.name || 'First Available'}
                  </span>
                </div>
                <div className="flex justify-between text-[#A0B2A0]">
                  <span>Date & Time:</span>
                  <span className="font-semibold text-[#D4A373]">
                    {selectedDate.toLocaleDateString()} at {selectedTimeSlot}
                  </span>
                </div>
                <div className="flex justify-between pt-1 border-t border-[#2A3B2A] font-bold text-[#EAF2EA]">
                  <span>Total Amount Due at Salon:</span>
                  <span className="text-[#D4A373]">₹{totalAmount} ({totalDuration} mins)</span>
                </div>
              </div>

              {/* Form Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#C0D0C0] uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Evelyn Vance"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none placeholder-[#5C705C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#C0D0C0] uppercase tracking-wider mb-1">
                    Mobile Phone (For Login & Reminders) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none placeholder-[#5C705C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#C0D0C0] uppercase tracking-wider mb-1">
                    Gender *
                  </label>
                  <select
                    value={clientGender}
                    onChange={(e) => setClientGender(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none cursor-pointer"
                  >
                    <option value="Female" className="bg-[#0A0D0A]">Female</option>
                    <option value="Male" className="bg-[#0A0D0A]">Male</option>
                    <option value="Other" className="bg-[#0A0D0A]">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#C0D0C0] uppercase tracking-wider mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. evelyn@example.com"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none placeholder-[#5C705C]"
                  />
                </div>

                {/* Welcome Beverage Choice */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#C0D0C0] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Coffee className="w-3.5 h-3.5 text-[#D4A373]" />
                    Complimentary Welcome Beverage Selection
                  </label>
                  <select
                    value={beverage}
                    onChange={(e) => setBeverage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none cursor-pointer"
                  >
                    <option value="Organic Rose Lavender Tea" className="bg-[#0A0D0A]">Organic Rose Lavender Tea</option>
                    <option value="Chilled Hibiscus Berry Infusion" className="bg-[#0A0D0A]">Chilled Hibiscus Berry Infusion</option>
                    <option value="Sparkling Organic Lemonade" className="bg-[#0A0D0A]">Sparkling Organic Lemonade</option>
                    <option value="Complimentary Glass of Chilled Prosecco" className="bg-[#0A0D0A]">
                      Complimentary Glass of Chilled Prosecco
                    </option>
                    <option value="Fresh Espresso / Cappuccino" className="bg-[#0A0D0A]">Fresh Espresso / Cappuccino</option>
                  </select>
                </div>

                {/* Notes */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#C0D0C0] uppercase tracking-wider mb-1">
                    Hair/Skin Notes or Allergy Requests (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Sensitive scalp, prefer quiet appointment, bridal event on Saturday..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-[#243024] text-xs text-[#EAF2EA] bg-[#0A0D0A] focus:ring-1 focus:ring-[#D4A373] focus:outline-none placeholder-[#5C705C]"
                  />
                </div>
              </div>

              {/* Navigation Bar */}
              <div className="pt-4 border-t border-[#243024] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="px-5 py-2.5 rounded-sm border border-[#2B3B2B] text-xs font-medium uppercase tracking-wider text-[#EAF2EA] hover:bg-[#1B261B] transition cursor-pointer"
                >
                  ← Back
                </button>

                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-wider hover:bg-[#E2B588] transition flex items-center gap-2 cursor-pointer shadow-lg"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0A0D0A]" />
                  <span>Confirm Appointment</span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 5: Final Instant Confirmation */}
          {currentStep === 5 && confirmedAppt && (
            <div className="text-center space-y-5 py-4 animate-in zoom-in-95">
              
              <div className="w-16 h-16 rounded-full bg-[#161F16] text-[#D4A373] flex items-center justify-center mx-auto shadow-inner border border-[#2A3B2A]">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest text-[#D4A373] font-bold">
                  Booking Confirmed!
                </span>
                <h3 className="font-serif-display text-3xl font-normal text-[#EAF2EA] mt-1">
                  We Can't Wait to See You Bloom
                </h3>
              </div>

              {/* Digital Pass Receipt Card */}
              <div className="bg-[#0A0D0A] p-6 rounded-sm border border-[#2A3B2A] shadow-md max-w-md mx-auto text-left space-y-3 relative overflow-hidden">
                <div className="flex justify-between items-center border-b border-[#243024] pb-3">
                  <div>
                    <div className="text-[10px] uppercase text-[#7C907C] tracking-wider">
                      Reference Code
                    </div>
                    <div className="font-serif-display text-2xl font-bold text-[#D4A373]">
                      {confirmedAppt.bookingRef}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] bg-[#1B261B] text-[#90B590] border border-[#2A3B2A] px-2.5 py-1 rounded-full font-bold">
                      {confirmedAppt.status}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-[#A0B2A0]">
                  <div>
                    <strong className="text-[#EAF2EA]">Client Name:</strong> {confirmedAppt.clientName}
                  </div>
                  <div>
                    <strong className="text-[#EAF2EA]">Mobile:</strong> {confirmedAppt.clientPhone}
                  </div>
                  <div>
                    <strong className="text-[#EAF2EA]">Gender:</strong> {confirmedAppt.clientGender || 'Not specified'}
                  </div>
                  <div>
                    <strong className="text-[#EAF2EA]">Services:</strong>{' '}
                    {confirmedAppt.services.map((s) => s.name).join(', ')}
                  </div>
                  <div>
                    <strong className="text-[#EAF2EA]">Specialist:</strong>{' '}
                    {confirmedAppt.specialist.name}
                  </div>
                  <div>
                    <strong className="text-[#EAF2EA]">Date & Time:</strong> {confirmedAppt.date} at{' '}
                    {confirmedAppt.timeSlot}
                  </div>
                  <div>
                    <strong className="text-[#EAF2EA]">Welcome Beverage:</strong>{' '}
                    {confirmedAppt.beveragePreference}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#243024] flex justify-between items-center text-xs font-bold text-[#EAF2EA]">
                  <span>Total Payable at Salon:</span>
                  <span className="text-[#D4A373] text-base">₹{confirmedAppt.totalAmount}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={downloadIcs}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-sm bg-[#121712] border border-[#2B3B2B] text-[#EAF2EA] text-xs font-semibold hover:bg-[#1B261B] transition flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Download className="w-4 h-4 text-[#D4A373]" />
                  Save to iCal / Google Calendar
                </button>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-sm bg-[#D4A373] text-[#0A0D0A] text-xs font-semibold uppercase tracking-wider hover:bg-[#E2B588] transition cursor-pointer"
                >
                  Done & Close
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
