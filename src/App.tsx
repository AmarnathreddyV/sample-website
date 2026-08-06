import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesPricingMenu } from './components/ServicesPricingMenu';
import { GallerySection } from './components/GallerySection';
import { SpecialistsSection } from './components/SpecialistsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { RealTimeBookingModal } from './components/RealTimeBookingModal';
import { MyAppointmentsModal } from './components/MyAppointmentsModal';
import { BeautyQuizModal } from './components/BeautyQuizModal';
import { InitialUserModal } from './components/InitialUserModal';
import { Appointment, Service, Specialist, UserProfile } from './types';

export default function App() {
  // User Profile stored in localStorage
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('bloom_theory_user_profile');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse saved user profile', e);
    }
    return null;
  });

  // Verification modal opens every time website reloads
  const [isUserModalOpen, setIsUserModalOpen] = useState<boolean>(true);

  // Appointments stored in state & localStorage
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem('bloom_theory_appointments');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse saved appointments', e);
    }
    return [];
  });

  // Modal Visibility States
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isMyAppointmentsOpen, setIsMyAppointmentsOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  // Preselected parameters for booking modal
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>(undefined);
  const [preselectedCategory, setPreselectedCategory] = useState<string | undefined>(undefined);

  // Synchronize localStorage
  useEffect(() => {
    try {
      localStorage.setItem('bloom_theory_appointments', JSON.stringify(appointments));
    } catch (e) {
      console.error('Failed to save appointments to localStorage', e);
    }
  }, [appointments]);

  useEffect(() => {
    try {
      if (userProfile) {
        localStorage.setItem('bloom_theory_user_profile', JSON.stringify(userProfile));
      }
    } catch (e) {
      console.error('Failed to save user profile to localStorage', e);
    }
  }, [userProfile]);

  // Handlers for Intake / Verification Modal
  const handleSaveUserProfile = (profile: UserProfile, isExisting: boolean, foundCount: number) => {
    setUserProfile(profile);
    setIsUserModalOpen(false);

    if (isExisting && foundCount > 0) {
      // Automatically show their previous appointments!
      setIsMyAppointmentsOpen(true);
    }
  };

  const handleLoginWithPhone = (mobileNumber: string) => {
    const cleanNum = mobileNumber.replace(/\D/g, '');
    const foundAppt = appointments.find((a) => a.clientPhone.replace(/\D/g, '').includes(cleanNum));
    
    if (foundAppt) {
      const updatedProfile: UserProfile = {
        name: foundAppt.clientName,
        mobile: foundAppt.clientPhone,
        gender: foundAppt.clientGender || 'Female',
      };
      setUserProfile(updatedProfile);
    } else if (!userProfile) {
      setUserProfile({
        name: 'Valued Client',
        mobile: mobileNumber,
        gender: 'Female',
      });
    }
  };

  // Handlers for Booking
  const handleOpenBooking = (category?: string, serviceId?: string) => {
    setPreselectedCategory(category);
    setPreselectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleSelectServiceToBook = (service: Service) => {
    setPreselectedServiceId(service.id);
    setPreselectedCategory(service.category);
    setIsBookingOpen(true);
  };

  const handleSelectArtistToBook = (specialist: Specialist) => {
    setIsBookingOpen(true);
  };

  const handleBookingConfirmed = (newAppointment: Appointment) => {
    setAppointments((prev) => [newAppointment, ...prev]);
    // Save or update user profile from booking
    if (newAppointment.clientName && newAppointment.clientPhone) {
      const newProfile: UserProfile = {
        name: newAppointment.clientName,
        mobile: newAppointment.clientPhone,
        gender: newAppointment.clientGender || userProfile?.gender || 'Female',
      };
      setUserProfile(newProfile);
    }
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#0A0D0A] text-[#C0D0C0] flex flex-col font-sans">
      
      {/* Navigation Header */}
      <Navbar
        onOpenBooking={(cat) => handleOpenBooking(cat)}
        onOpenMyAppointments={() => setIsMyAppointmentsOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenUserModal={() => setIsUserModalOpen(true)}
        appointmentsCount={appointments.length}
        currentUserProfile={userProfile}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero
          onOpenBooking={(cat) => handleOpenBooking(cat)}
          onOpenQuiz={() => setIsQuizOpen(true)}
        />

        {/* Pricing & Services Menu */}
        <ServicesPricingMenu onSelectServiceToBook={handleSelectServiceToBook} />

        {/* Online Gallery */}
        <GallerySection onBookCategory={(cat) => handleOpenBooking(cat)} />

        {/* Master Specialists */}
        <SpecialistsSection onSelectArtistToBook={handleSelectArtistToBook} />

        {/* Customer Testimonials */}
        <ReviewsSection />

        {/* Contact, Location & FAQ */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Initial Entry User Details Modal */}
      <InitialUserModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        onSaveProfile={handleSaveUserProfile}
        appointments={appointments}
        existingProfile={userProfile}
      />

      {/* Real-Time Appointment Booking Wizard Modal */}
      <RealTimeBookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedServiceId={preselectedServiceId}
        preselectedCategory={preselectedCategory}
        userProfile={userProfile}
        onBookingConfirmed={handleBookingConfirmed}
      />

      {/* My Appointments Portal Drawer */}
      <MyAppointmentsModal
        isOpen={isMyAppointmentsOpen}
        onClose={() => setIsMyAppointmentsOpen(false)}
        appointments={appointments}
        onCancelAppointment={handleCancelAppointment}
        onOpenNewBooking={() => {
          setIsMyAppointmentsOpen(false);
          setIsBookingOpen(true);
        }}
        currentUserProfile={userProfile}
        onLoginWithPhone={handleLoginWithPhone}
      />

      {/* Beauty Consultation Quiz Modal */}
      <BeautyQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onSelectServiceToBook={handleSelectServiceToBook}
      />

    </div>
  );
}
