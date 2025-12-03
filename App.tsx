
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { PackagesPage } from './pages/PackagesPage';
import { PackageDetailsPage } from './pages/PackageDetailsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BookingPage } from './pages/BookingPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { PaymentPage } from './pages/PaymentPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { VerifyEmailPage } from './pages/VerifyEmailPage';
import { DashboardLayout } from './components/DashboardLayout';
import { DashboardHomePage } from './pages/DashboardHomePage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { DashboardBookingDetailsPage } from './pages/DashboardBookingDetailsPage';
import { ProfileSettingsPage } from './pages/ProfileSettingsPage';
import { SecuritySettingsPage } from './pages/SecuritySettingsPage';
import { AgencyDashboardPage } from './pages/AgencyDashboardPage';
import { AgencyPackagesPage } from './pages/AgencyPackagesPage';
import { AgencyCreatePackagePage } from './pages/AgencyCreatePackagePage';
import { AgencyEditPackagePage } from './pages/AgencyEditPackagePage'; // Import
import { AgencyBookingsPage } from './pages/AgencyBookingsPage';
import { AgencyBookingDetailPage } from './pages/AgencyBookingDetailPage';
import { AgencyPayoutsPage } from './pages/AgencyPayoutsPage';
import { AgencyProfilePage } from './pages/AgencyProfilePage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminAgenciesPage } from './pages/AdminAgenciesPage'; 
import { AdminAgencyDetailPage } from './pages/AdminAgencyDetailPage';
import { AdminBookingsPage } from './pages/AdminBookingsPage';
import { AdminBookingDetailPage } from './pages/AdminBookingDetailPage';
import { AdminPayoutsPage } from './pages/AdminPayoutsPage';
import { AdminPayoutDetailPage } from './pages/AdminPayoutDetailPage';
import { Footer } from './components/Footer';
import { ALL_PACKAGES, MOCK_BOOKINGS, MOCK_AGENCY_ALL_BOOKINGS, MOCK_ALL_AGENCIES, MOCK_ADMIN_BOOKINGS, MOCK_ADMIN_PAYOUTS } from './constants';
import { BookingData, TripPackage, Booking, AdminPayout } from './types';

// Steps definition for internal routing state
type PageState = 
  | 'home' 
  | 'packages' 
  | 'details' 
  | 'about'
  | 'contact'
  | 'booking_step1' 
  | 'booking_step2' 
  | 'booking_step3' 
  | 'booking_confirmation'
  | 'login'
  | 'signup'
  | 'forgot_password'
  | 'reset_password'
  | 'verify_email'
  | 'dashboard_home'
  | 'dashboard_bookings'
  | 'dashboard_booking_detail'
  | 'dashboard_profile'
  | 'dashboard_security'
  | 'agency_dashboard'
  | 'agency_packages'
  | 'agency_create_package'
  | 'agency_edit_package' // Added
  | 'agency_bookings'
  | 'agency_booking_detail'
  | 'agency_payouts'
  | 'agency_profile'
  | 'admin_dashboard'
  | 'admin_agencies'
  | 'admin_agency_detail'
  | 'admin_bookings'
  | 'admin_booking_detail'
  | 'admin_payouts'
  | 'admin_payout_detail';

function App() {
  const [currentPage, setCurrentPage] = useState<PageState>('home');
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [selectedAgencyId, setSelectedAgencyId] = useState<string | null>(null);
  const [selectedPayoutId, setSelectedPayoutId] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Booking Flow State
  const [bookingData, setBookingData] = useState<BookingData>({
    packageId: '',
    date: '',
    guests: 1,
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    travelers: [],
    totalPrice: 0,
  });

  const getSelectedPackage = (): TripPackage => {
    return ALL_PACKAGES.find(p => p.id === selectedPackageId) || ALL_PACKAGES[0];
  };

  const getSelectedBooking = (): Booking => {
    return MOCK_BOOKINGS.find(b => b.id === selectedBookingId) || MOCK_BOOKINGS[0];
  }

  const getSelectedAgencyBooking = () => {
    return MOCK_AGENCY_ALL_BOOKINGS.find(b => b.id === selectedBookingId) || MOCK_AGENCY_ALL_BOOKINGS[0];
  }
  
  const getSelectedAgency = () => {
    return MOCK_ALL_AGENCIES.find(a => a.id === selectedAgencyId) || MOCK_ALL_AGENCIES[0];
  }

  const getSelectedAdminBooking = () => {
    return MOCK_ADMIN_BOOKINGS.find(b => b.id === selectedBookingId) || MOCK_ADMIN_BOOKINGS[0];
  }

  const getSelectedAdminPayout = () => {
    return MOCK_ADMIN_PAYOUTS.find(p => p.id === selectedPayoutId) || MOCK_ADMIN_PAYOUTS[0];
  }

  const currentPackage = getSelectedPackage();
  const currentBooking = getSelectedBooking();

  // Navigation Handlers
  const handleNavigate = (page: string) => {
    setCurrentPage(page as PageState);
    window.scrollTo(0, 0);
  };

  const handlePackageClick = (id: string) => {
    setSelectedPackageId(id);
    setCurrentPage('details');
    window.scrollTo(0, 0);
  };

  const handleBookingDetail = (id: string) => {
    setSelectedBookingId(id);
    setCurrentPage('dashboard_booking_detail');
    window.scrollTo(0, 0);
  }

  const handleAgencyBookingDetail = (id: string) => {
    setSelectedBookingId(id);
    setCurrentPage('agency_booking_detail');
    window.scrollTo(0, 0);
  }

  const handleAgencyEditPackage = (id: string) => {
    setSelectedPackageId(id);
    setCurrentPage('agency_edit_package');
    window.scrollTo(0, 0);
  }

  const handleAdminAgencyDetail = (id: string) => {
    setSelectedAgencyId(id);
    setCurrentPage('admin_agency_detail');
    window.scrollTo(0, 0);
  }

  const handleAdminBookingDetail = (id: string) => {
    setSelectedBookingId(id);
    setCurrentPage('admin_booking_detail');
    window.scrollTo(0, 0);
  }

  const handleAdminPayoutDetail = (id: string) => {
    setSelectedPayoutId(id);
    setCurrentPage('admin_payout_detail');
    window.scrollTo(0, 0);
  }

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    handleNavigate('dashboard_home');
  }

  const handleStartBooking = (initialData: Partial<BookingData>) => {
    if (!selectedPackageId) return;
    const pkg = getSelectedPackage();
    
    // Calculate total including taxes for the start
    const basePrice = pkg.price * (initialData.guests || 1);
    const taxes = Math.round(basePrice * 0.10);

    setBookingData({
      ...bookingData,
      packageId: selectedPackageId,
      date: initialData.date || '',
      guests: initialData.guests || 1,
      totalPrice: basePrice + taxes,
      travelers: [], // Reset travelers
      bookingReference: undefined
    });
    setCurrentPage('booking_step1');
    window.scrollTo(0, 0);
  };

  const updateBookingData = (data: Partial<BookingData>) => {
    const pkg = getSelectedPackage();
    let newTotal = bookingData.totalPrice;

    // Recalculate price if guests change
    if (data.guests) {
       const basePrice = pkg.price * data.guests;
       const taxes = Math.round(basePrice * 0.10);
       newTotal = basePrice + taxes;
    }

    setBookingData(prev => ({ ...prev, ...data, totalPrice: newTotal }));
  };

  const handlePaymentSuccess = async () => {
    // Generate mock reference
    const ref = `TRIP-${Math.floor(Math.random() * 1000000)}`;
    setBookingData(prev => ({ ...prev, bookingReference: ref }));
    setCurrentPage('booking_confirmation');
    window.scrollTo(0, 0);
  };

  // Render Logic
  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPackageClick={handlePackageClick} onNavigate={handleNavigate} />;
      case 'packages':
        return <PackagesPage onPackageClick={handlePackageClick} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage />;
      case 'details':
        return selectedPackageId ? (
          <PackageDetailsPage 
            packageData={currentPackage} 
            onBack={() => setCurrentPage('packages')}
            onBook={(date, guests) => handleStartBooking({ date, guests })}
          />
        ) : null;
      case 'booking_step1':
        return (
          <BookingPage 
            pkg={currentPackage}
            bookingData={bookingData}
            updateBookingData={updateBookingData}
            onNext={() => { setCurrentPage('booking_step2'); window.scrollTo(0,0); }}
            onBack={() => setCurrentPage('details')}
          />
        );
      case 'booking_step2':
        return (
           <CheckoutPage
             pkg={currentPackage}
             bookingData={bookingData}
             updateBookingData={updateBookingData}
             onNext={() => { setCurrentPage('booking_step3'); window.scrollTo(0,0); }}
             onBack={() => setCurrentPage('booking_step1')}
           />
        );
      case 'booking_step3':
        return (
           <PaymentPage
             pkg={currentPackage}
             bookingData={bookingData}
             onPay={handlePaymentSuccess}
             onBack={() => setCurrentPage('booking_step2')}
           />
        );
      case 'booking_confirmation':
        return (
           <ConfirmationPage 
             pkg={currentPackage}
             bookingData={bookingData}
             onHome={() => setCurrentPage('home')}
             onExplore={() => handleNavigate('packages')}
           />
        );
      // Auth Pages
      case 'login':
        return <LoginPage onNavigate={(p) => handleNavigate(p)} onLoginSuccess={handleLoginSuccess} />;
      case 'signup':
        return <SignupPage onNavigate={(p) => handleNavigate(p)} />;
      case 'forgot_password':
        return <ForgotPasswordPage onNavigate={(p) => handleNavigate(p)} />;
      case 'reset_password':
        return <ResetPasswordPage onNavigate={(p) => handleNavigate(p)} />;
      case 'verify_email':
        return <VerifyEmailPage onNavigate={(p) => handleNavigate(p)} />;
      
      // User Dashboard Pages
      case 'dashboard_home':
        return (
          <DashboardLayout activePage="dashboard_home" onNavigate={handleNavigate} variant="user">
            <DashboardHomePage 
              onNavigate={handleNavigate} 
              onPackageClick={handlePackageClick} 
              onViewBooking={handleBookingDetail} 
            />
          </DashboardLayout>
        );
      case 'dashboard_bookings':
        return (
           <DashboardLayout activePage="dashboard_bookings" onNavigate={handleNavigate} variant="user">
             <MyBookingsPage onViewBooking={handleBookingDetail} onExplore={() => handleNavigate('packages')} />
           </DashboardLayout>
        );
      case 'dashboard_booking_detail':
        return (
          <DashboardLayout activePage="dashboard_bookings" onNavigate={handleNavigate} variant="user">
            <DashboardBookingDetailsPage booking={currentBooking} onBack={() => handleNavigate('dashboard_bookings')} />
          </DashboardLayout>
        );
      case 'dashboard_profile':
        return (
           <DashboardLayout activePage="dashboard_profile" onNavigate={handleNavigate} variant="user">
             <ProfileSettingsPage />
           </DashboardLayout>
        );
      case 'dashboard_security':
        return (
           <DashboardLayout activePage="dashboard_security" onNavigate={handleNavigate} variant="user">
             <SecuritySettingsPage />
           </DashboardLayout>
        );

      // Agency Dashboard
      case 'agency_dashboard':
        return (
           <DashboardLayout activePage="agency_dashboard" onNavigate={handleNavigate} variant="agency">
             <AgencyDashboardPage />
           </DashboardLayout>
        );
      case 'agency_packages':
         return (
           <DashboardLayout activePage="agency_packages" onNavigate={handleNavigate} variant="agency">
             <AgencyPackagesPage onEdit={handleAgencyEditPackage} />
           </DashboardLayout>
        );
      case 'agency_create_package':
         return (
           <DashboardLayout activePage="agency_create_package" onNavigate={handleNavigate} variant="agency">
             <AgencyCreatePackagePage />
           </DashboardLayout>
        );
      case 'agency_edit_package':
         return (
           <DashboardLayout activePage="agency_packages" onNavigate={handleNavigate} variant="agency">
             <AgencyEditPackagePage packageId={selectedPackageId} onBack={() => handleNavigate('agency_packages')} />
           </DashboardLayout>
        );
      case 'agency_bookings':
         return (
           <DashboardLayout activePage="agency_bookings" onNavigate={handleNavigate} variant="agency">
             <AgencyBookingsPage onViewDetail={handleAgencyBookingDetail} />
           </DashboardLayout>
        );
      case 'agency_booking_detail':
          return (
            <DashboardLayout activePage="agency_bookings" onNavigate={handleNavigate} variant="agency">
              <AgencyBookingDetailPage booking={getSelectedAgencyBooking()} onBack={() => handleNavigate('agency_bookings')} />
            </DashboardLayout>
          );
      case 'agency_payouts':
          return (
            <DashboardLayout activePage="agency_payouts" onNavigate={handleNavigate} variant="agency">
              <AgencyPayoutsPage />
            </DashboardLayout>
          );
      case 'agency_profile':
          return (
            <DashboardLayout activePage="agency_profile" onNavigate={handleNavigate} variant="agency">
              <AgencyProfilePage />
            </DashboardLayout>
          );
      
      // Admin Dashboard
      case 'admin_dashboard':
        return (
           <DashboardLayout activePage="admin_dashboard" onNavigate={handleNavigate} variant="admin">
             <AdminDashboardPage />
           </DashboardLayout>
        );
      case 'admin_agencies':
        return (
           <DashboardLayout activePage="admin_agencies" onNavigate={handleNavigate} variant="admin">
             <AdminAgenciesPage onViewDetail={handleAdminAgencyDetail} />
           </DashboardLayout>
        );
      case 'admin_agency_detail':
        return (
           <DashboardLayout activePage="admin_agencies" onNavigate={handleNavigate} variant="admin">
             <AdminAgencyDetailPage agency={getSelectedAgency()} onBack={() => handleNavigate('admin_agencies')} />
           </DashboardLayout>
        );
      case 'admin_bookings':
        return (
            <DashboardLayout activePage="admin_bookings" onNavigate={handleNavigate} variant="admin">
              <AdminBookingsPage onViewDetail={handleAdminBookingDetail} />
            </DashboardLayout>
        );
      case 'admin_booking_detail':
        return (
            <DashboardLayout activePage="admin_bookings" onNavigate={handleNavigate} variant="admin">
              <AdminBookingDetailPage booking={getSelectedAdminBooking()} onBack={() => handleNavigate('admin_bookings')} />
            </DashboardLayout>
        );
      case 'admin_payouts':
        return (
            <DashboardLayout activePage="admin_payouts" onNavigate={handleNavigate} variant="admin">
              <AdminPayoutsPage onViewDetail={handleAdminPayoutDetail} />
            </DashboardLayout>
        );
      case 'admin_payout_detail':
        return (
            <DashboardLayout activePage="admin_payouts" onNavigate={handleNavigate} variant="admin">
              <AdminPayoutDetailPage payout={getSelectedAdminPayout()} onBack={() => handleNavigate('admin_payouts')} />
            </DashboardLayout>
        );

      default:
        return <HomePage onPackageClick={handlePackageClick} onNavigate={handleNavigate} />;
    }
  };

  // Determine visibility states
  const isAuthPage = ['login', 'signup', 'forgot_password', 'reset_password', 'verify_email'].includes(currentPage);
  const isBookingFlow = ['booking_step1', 'booking_step2', 'booking_step3', 'booking_confirmation'].includes(currentPage);
  const isDashboard = currentPage.startsWith('dashboard_') || currentPage.startsWith('agency_') || currentPage.startsWith('admin_');

  const showHeader = !isAuthPage && !isBookingFlow && !isDashboard;
  const showFooter = !isAuthPage && !isBookingFlow && !isDashboard;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      {showHeader && <Header onNavigate={handleNavigate} isLoggedIn={isLoggedIn} />}
      
      {/* Booking Header */}
      {isBookingFlow && currentPage !== 'booking_confirmation' && (
         <div className="bg-white border-b border-slate-200 py-4 px-6 flex justify-between items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavigate('home')}>
               <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">T</div>
               <span className="text-xl font-bold text-slate-900 tracking-tight">TripGenie</span>
            </div>
            <div className="text-sm text-slate-500 font-medium">Secure Checkout</div>
         </div>
      )}
      
      <div className="flex-grow">
        {renderContent()}
      </div>

      {showFooter && <Footer />}
    </div>
  );
}

export default App;
