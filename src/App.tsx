import React, { useState, useEffect } from 'react';
import { 
  Leaf, 
  Cpu, 
  Star, 
  DollarSign, 
  Check, 
  HelpCircle, 
  TrendingUp, 
  X, 
  Menu, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Car, 
  MapPin, 
  ExternalLink,
  MessageSquare,
  Award,
  Clock,
  ChevronDown
} from 'lucide-react';
import { Landmark, Booking } from './types';
import { LANDMARKS, FARES, BRAND_STORY, CITIES, MOCK_DRIVERS } from './data';
import BookingForm from './components/BookingForm';
import TripHistory from './components/TripHistory';

const xanhSmHero = '/src/assets/images/xanh_sm_hero_1779514446437.png';

export default function App() {
  const [selectedCity, setSelectedCity] = useState<'Hanoi' | 'HCMC' | 'DN' | 'QuangNgai'>('QuangNgai');
  const [pickupLandmark, setPickupLandmark] = useState<Landmark | null>(null);
  const [dropoffLandmark, setDropoffLandmark] = useState<Landmark | null>(null);
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [co2Saved, setCo2Saved] = useState(148293.4); // Initial kilograms of CO2 saved
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Booking history state & rebook prefill state
  const [bookingsHistory, setBookingsHistory] = useState<Booking[]>([]);
  const [rebookTripData, setRebookTripData] = useState<Booking | null>(null);

  // Load initial history from localStorage or set defaults
  useEffect(() => {
    const saved = localStorage.getItem('xanhsm_booking_history');
    if (saved) {
      try {
        setBookingsHistory(JSON.parse(saved));
      } catch (err) {
        console.error('Error parsing booking history', err);
      }
    } else {
      const initialMocks: Booking[] = [
        {
          id: 'GSM-8492',
          customerName: 'Nguyễn Duy Quang',
          phoneNumber: '0328981582',
          pickup: 'Ga Quảng Ngãi',
          dropoff: 'Biển Mỹ Khê Quảng Ngãi',
          carType: '4_seater',
          departureTime: 'Hôm qua, 14:30',
          distance: 14.5,
          price: 174000,
          status: 'completed',
          driver: MOCK_DRIVERS[0]
        },
        {
          id: 'GSM-3921',
          customerName: 'Nguyễn Duy Quang',
          phoneNumber: '0328981582',
          pickup: 'Vincom Plaza Quảng Ngãi',
          dropoff: 'Khu chứng tích Sơn Mỹ',
          carType: '7_seater',
          departureTime: 'Hôm kia, 08:15',
          distance: 11.2,
          price: 179200,
          status: 'completed',
          driver: MOCK_DRIVERS[1]
        }
      ];
      setBookingsHistory(initialMocks);
      localStorage.setItem('xanhsm_booking_history', JSON.stringify(initialMocks));
    }
  }, []);

  // Live tick up of the carbon emissions reduction counter to demonstrate premium engineering
  useEffect(() => {
    const timer = setInterval(() => {
      setCo2Saved(prev => prev + 0.12);
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  // When city changes, reset selections and active booking
  const handleCityChange = (city: 'Hanoi' | 'HCMC' | 'DN' | 'QuangNgai') => {
    setSelectedCity(city);
    setPickupLandmark(null);
    setDropoffLandmark(null);
    setActiveBooking(null);
  };

  // Sync selection helper from map click
  const handleSelectPickup = (landmark: Landmark) => {
    setPickupLandmark(landmark);
  };

  const handleSelectDropoff = (landmark: Landmark) => {
    setDropoffLandmark(landmark);
  };

  const handleBookTaxi = (booking: Booking) => {
    setActiveBooking(booking);
    
    // Save to local state and persist to local storage
    const updatedHistory = [booking, ...bookingsHistory];
    setBookingsHistory(updatedHistory);
    localStorage.setItem('xanhsm_booking_history', JSON.stringify(updatedHistory));
    
    // Reset any active prefill state
    setRebookTripData(null);

    // Smoothly scroll down to focus onto the interactive-playground section
    const element = document.getElementById('interactive-playground');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleResetBooking = () => {
    setActiveBooking(null);
    setPickupLandmark(null);
    setDropoffLandmark(null);
    setRebookTripData(null);
  };

  const handleRebookTrip = (trip: Booking) => {
    setRebookTripData(trip);
    // Scroll smoothly to booking card
    const formCard = document.getElementById('booking-form-card');
    if (formCard) {
      formCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleDeleteTrip = (id: string) => {
    const updated = bookingsHistory.filter(t => t.id !== id);
    setBookingsHistory(updated);
    localStorage.setItem('xanhsm_booking_history', JSON.stringify(updated));
  };

  const handleClearAllHistory = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa tất cả lịch sử chuyến đi không?')) {
      setBookingsHistory([]);
      localStorage.removeItem('xanhsm_booking_history');
    }
  };

  const faqItems = [
    {
      q: "Xanh SM sử dụng những loại ô tô điện nào?",
      a: "Xanh SM sử dụng 100% xe thuần điện thông minh được sản xuất bởi VinFast. Đối với dòng taxi thông dụng (Taxi 4 chỗ), quý khách sẽ trải nghiệm xe VinFast VF 5 Plus hoặc VF e34. Đối với dòng taxi cao cấp (Xanh Luxury 7 chỗ), quý khách được phục vụ bằng xe SUV điện hạng sang VinFast VF 8 hoặc VF 9."
    },
    {
      q: "Giá cước hiển thị khi đặt xe có thay đổi trong suốt hành trình không?",
      a: "Không. Giá cước ước tính hiển thị trên trang web và ứng dụng là mức cước minh bạch cố định dựa trên lộ trình ngắn nhất. Bạn sẽ không lo bị tăng giá bất hợp lý do kẹt xe hoặc thời tiết mưa bão."
    },
    {
      q: "Hệ thống tính khoảng cách giữa các điểm đón và điểm đến như thế nào?",
      a: "Hệ thống sử dụng các tọa độ nút định danh gắn liền với các địa danh nổi tiếng tại Hà Nội, TP.HCM và Đà Nẵng, sau đó đo lường chính xác khoảng cách di chuyển thực tế qua mạng lưới giao thông mô phỏng trực quan để tính cước chính xác nhất."
    },
    {
      q: "Tôi có được xuất hóa đơn VAT cho chuyến đi không?",
      a: "Có. Tất cả các hành trình di chuyển cùng Xanh SM đều được hỗ trợ xuất hoá đơn điện tử trực tiếp gửi về email đã đăng ký của quý khách sau khi chuyến đi hoàn thành."
    }
  ];

  return (
    <div className="min-h-screen text-slate-800 flex flex-col font-sans selection:bg-xanhsm selection:text-white" id="main-app">
      
      {/* 1. Header Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-rose-50/10 shadow-sm" id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo container */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-xanhsm flex items-center justify-center text-white font-black text-lg shadow-md shadow-xanhsm/20 animate-pulse">
                <Leaf size={18} className="fill-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg text-xanhsm-deep tracking-wider font-sans leading-none">Xanh SM</span>
                <span className="text-[10px] font-bold text-xanhsm uppercase tracking-wider font-mono">Quảng Ngãi</span>
              </div>
            </div>

            {/* Desktop Navigation Linkages */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
              <a href="#about-section" className="hover:text-xanhsm transition-colors">Giới Thiệu</a>
              <a href="#interactive-playground" className="hover:text-xanhsm transition-colors flex items-center gap-1.5 bg-xanhsm-light text-xanhsm px-3 py-1 rounded-full border border-xanhsm/20">
                <span className="w-1.5 h-1.5 bg-xanhsm rounded-full animate-ping" />
                Đặt Xe Trực Tiếp
              </a>
              <a href="#tariff-table-section" className="hover:text-xanhsm transition-colors">Bảng Giá Cước</a>
              <a href="#brand-story-section" className="hover:text-xanhsm transition-colors">Ưu Điểm</a>
              <a href="#faq-section" className="hover:text-xanhsm transition-colors">Hỏi Đáp</a>
            </nav>

            {/* Action buttons on desktop */}
            <div className="hidden md:flex items-center gap-4">
              <a 
                href="tel:0328981582" 
                className="text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-xl transition-all border border-slate-200 flex items-center gap-1.5"
              >
                <span>Hotline: 032 898 1582</span>
              </a>
              <a 
                href="#interactive-playground"
                className="bg-xanhsm hover:bg-xanhsm-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md hover:shadow-lg shadow-xanhsm/15"
              >
                Trải Nghiệm Ngay
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-all cursor-pointer"
                aria-label="Toggle Mobile Menu"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3 shadow-lg transform origin-top transition-all duration-300">
            <a 
              href="#about-section" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block p-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              Giới Thiệu
            </a>
            <a 
              href="#interactive-playground" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block p-2 text-sm font-semibold text-xanhsm bg-xanhsm-light rounded-lg"
            >
              🚀 Đặt Xe Trực Tiếp
            </a>
            <a 
              href="#tariff-table-section" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block p-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              Bảng Giá Cước
            </a>
            <a 
              href="#brand-story-section" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block p-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              Ưu Điểm Vượt Trội
            </a>
            <a 
              href="#faq-section" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block p-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              Hỏi Đáp
            </a>
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <a 
                href="tel:0328981582"
                className="p-2.5 text-xs text-center font-bold text-slate-700 bg-slate-100 rounded-xl"
              >
                Hotline: 032 898 1582
              </a>
              <a 
                href="#interactive-playground"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2.5 text-xs text-center font-bold text-white bg-xanhsm rounded-xl shadow-md"
              >
                Đặt Chuyến Trực Tiếp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 2. Hero Presentation Banner Section */}
      <section className="relative overflow-hidden py-16 lg:py-24 bg-white" id="about-section">
        {/* Abstract background decorative patterns */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-xanhsm-light/40 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-50 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left Content Column */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-xanhsm-light text-xanhsm px-3.5 py-1.5 rounded-full border border-xanhsm/20 text-xs font-bold tracking-wide uppercase">
                <Zap size={14} className="fill-xanhsm animate-pulse" />
                <span>Hợp tác xã giao thông xanh đầu tiên Việt Nam</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-none">
                Chuyển Đổi Xanh <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-xanhsm to-emerald-600">
                  Kiến Tạo Tương Lai
                </span>
              </h1>
              
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Hãng taxi thuần điện đầu tiên tại Việt Nam, sử dụng 100% dòng xe điện thông minh 
                <strong className="text-xanhsm-deep font-semibold"> VinFast</strong> sạch sẽ, hoàn toàn không mùi động cơ xăng dầu và không tiếng ồn, mang lại sự dễ chịu cho từng hành khách.
              </p>

              {/* Dynamic live dashboard stats counters */}
              <div className="grid grid-cols-3 gap-6 pt-4 max-w-lg border-t border-slate-100">
                <div>
                  <span className="block text-3xl font-black text-xanhsm font-mono tracking-tight">0%</span>
                  <span className="block text-xs text-slate-500 font-semibold mt-1">Khí thải độc hại</span>
                </div>
                <div>
                  <span className="block text-3xl font-black text-xanhsm font-mono tracking-tight">0</span>
                  <span className="block text-xs text-slate-500 font-semibold mt-1">Tiếng ồn động cơ</span>
                </div>
                <div>
                  <span className="block text-3xl font-black text-xanhsm font-mono tracking-tight">100%</span>
                  <span className="block text-xs text-slate-500 font-semibold mt-1">Xe điện VinFast</span>
                </div>
              </div>

              {/* Instant call-to-actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <a 
                  href="tel:0328981582" 
                  className="bg-[#00b1a7] hover:bg-[#009b92] text-white font-bold py-3.5 px-6 rounded-xl transition-all border border-[#00b1a7] text-center uppercase"
                >
                  HOTLINE: 032 898 1582
                </a>
                <a 
                  href="#interactive-playground" 
                  className="bg-xanhsm hover:bg-xanhsm-dark text-white font-bold py-3.5 px-7 rounded-xl transition-all shadow-lg hover:shadow-xl hover:shadow-xanhsm/25 text-center flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>ĐẶT XE NGAY</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
                </a>
              </div>

              {/* live counter for CO2 saved */}
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-500/10 flex items-center gap-4 mt-8">
                <div className="p-2.5 bg-emerald-500 text-white rounded-xl shadow-md">
                  <Leaf size={20} className="fill-white" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-widest font-bold text-emerald-600 block">CO2 ĐÃ TIẾT KIỆM HÔM NAY TẠI VN</span>
                  <span className="text-xl font-extrabold text-slate-800 font-mono tracking-tight">
                    {co2Saved.toLocaleString('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
                  </span>
                </div>
              </div>
            </div>

            {/* Right Graphics/Image Column */}
            <div className="relative">
              {/* Backing decorative glow blobs */}
              <div className="absolute -inset-1 bg-gradient-to-r from-xanhsm to-teal-500 rounded-3xl blur-md opacity-25" />
              
              {/* Premium image viewport wrapping our generated asset */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-150">
                <img 
                  src={xanhSmHero} 
                  alt="VinFast Electric Taxi Xanh SM" 
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual floaty labels overlaying the image to feel interactive */}
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100 max-w-xs flex items-center gap-3 animate-[float_4s_ease-in-out_infinite]">
                  <div className="p-2.5 bg-xanhsm text-white rounded-xl">
                    <Star size={16} className="fill-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-slate-800">VinFast Smart Cars</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">VF 5, VF e34, VF 8 cao cấp có hỗ trợ trợ lý ảo giọng nói tiếng Việt.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE PLAYGROUND SECTION WITH CENTERED INTERACTIVE BOOKING FORM */}
      <section className="bg-slate-50 py-16 border-y border-slate-100" id="interactive-playground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Subsection Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-xanhsm uppercase tracking-widest bg-xanhsm-light px-3.5 py-1.5 rounded-full inline-block">Hành Trình Xanh Quảng Ngãi</span>
            <h2 className="text-3xl font-extrabold text-slate-950 mt-3 tracking-tight">Đặt Xe Tiện Lợi & Nhanh Chóng</h2>
            <p className="text-slate-500 text-sm mt-3 leading-relaxed">
              Điền các thông tin hành trình vào biểu mẫu bên dưới. Hệ thống sẽ ngay lập tức tính toán cước phí minh bạch và khởi tạo xe đón tận nơi trong khu vực Quảng Ngãi.
            </p>
          </div>

          {/* Centered card container - beautifully optimized for zero-map display */}
          <div className="max-w-3xl mx-auto">
            {activeBooking ? (
              <div className="bg-white rounded-3xl border border-emerald-100 shadow-xl overflow-hidden relative p-8 text-center space-y-6 transform animate-[slideUp_0.4s_ease-out]">
                <div className="absolute top-0 left-0 right-0 h-2 bg-emerald-500" />
                
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <span className="text-3xl">✓</span>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full inline-block">
                    Đặt xe thành công • {activeBooking.id}
                  </span>
                  <h3 className="text-2xl font-black text-slate-900">Tài xế đang di chuyển tới bạn!</h3>
                  <p className="text-slate-500 text-sm max-w-md mx-auto">
                    Kính chào <strong className="text-slate-800 font-semibold">{activeBooking.customerName}</strong>, tài xế của chúng tôi đã tiếp nhận yêu cầu đặt chuyến đi từ <strong className="text-xanhsm-deep font-semibold">{activeBooking.pickup}</strong> đến <strong className="text-xanhsm-deep font-semibold">{activeBooking.dropoff}</strong>.
                  </p>
                </div>

                {/* Driver Summary Detail Panel */}
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 max-w-lg mx-auto text-left grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <div className="flex items-center gap-3">
                    <img 
                      src={activeBooking.driver?.avatar} 
                      alt="Driver photograph" 
                      className="w-14 h-14 rounded-full object-cover border-2 border-xanhsm shadow-sm"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">{activeBooking.driver?.name}</h4>
                      <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                        <Star size={12} className="fill-emerald-500 stroke-none" />
                        <span>{activeBooking.driver?.rating} (Đạt Chuẩn 5★)</span>
                      </p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">{activeBooking.driver?.licensePlate}</p>
                    </div>
                  </div>

                  <div className="border-t sm:border-t-0 sm:border-l border-slate-200 pt-3 sm:pt-0 sm:pl-5 space-y-1 text-slate-600 text-xs">
                    <div>
                      <span>Thời gian:</span> <strong className="text-slate-800">{activeBooking.departureTime}</strong>
                    </div>
                    <div>
                      <span>Khoảng cách ước tính:</span> <strong className="text-slate-800">{activeBooking.distance} km</strong>
                    </div>
                    <div>
                      <span>Loại phương tiện:</span> <strong className="text-slate-800">{activeBooking.carType === '4_seater' ? 'Xe điện 4 chỗ' : 'Luxury 7 chỗ'}</strong>
                    </div>
                    <div className="text-lg font-bold text-xanhsm-deep pt-1.5 border-t border-slate-200/50 mt-1.5 flex justify-between items-baseline">
                      <span>Cước ước tính:</span>
                      <span className="text-xanhsm font-mono font-bold">{activeBooking.price.toLocaleString()}đ</span>
                    </div>
                  </div>
                </div>

                {/* Live actions for direct support */}
                <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-md mx-auto pt-4">
                  <a 
                    href={`tel:${activeBooking.driver?.phone}`}
                    className="w-full sm:w-auto bg-slate-900 hover:bg-slate-950 text-white text-xs font-bold py-3 px-5 rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <span>Gọi Tài Xế ({activeBooking.driver?.phone})</span>
                  </a>
                  <button 
                    onClick={handleResetBooking}
                    className="w-full sm:w-auto bg-xanhsm hover:bg-xanhsm-dark text-white text-xs font-bold py-3 px-5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-xanhsm/15"
                  >
                    <span>Đặt chuyến khác</span>
                  </button>
                </div>
              </div>
            ) : (
              <BookingForm 
                selectedCity={selectedCity}
                onChangeCity={handleCityChange}
                pickupLandmark={pickupLandmark}
                dropoffLandmark={dropoffLandmark}
                onSelectPickup={handleSelectPickup}
                onSelectDropoff={handleSelectDropoff}
                onBook={handleBookTaxi}
                activeBooking={activeBooking}
                rebookData={rebookTripData}
              />
            )}

            {/* Render Trip History directly below or integrated with the booking card */}
            <div className="pt-6 border-t border-slate-200/50">
              <TripHistory 
                history={bookingsHistory}
                onRebook={handleRebookTrip}
                onDeleteTrip={handleDeleteTrip}
                onClearHistory={handleClearAllHistory}
              />
            </div>
          </div>

        </div>
      </section>

      {/* 4. TRANSPARENT FARE / TARIFF PRICE MATRIX SECTION */}
      <section className="bg-white py-16" id="tariff-table-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Block Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full inline-block">Minh Bạch Tuyệt Đối</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">Bảng Giá Cước Taxi Điện Xanh SM</h2>
            <p className="text-slate-500 text-sm mt-2">
              Chúng tôi cam kết luôn minh bạch về giá cước, không phát sinh chi phí ẩn ngoài tổng lộ trình hiển thị.
            </p>
          </div>

          {/* Grid detailing our two main rates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {FARES.map((fare, idx) => (
              <div 
                key={fare.type}
                className="bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8 relative hover:scale-[1.02] hover:border-xanhsm/20 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Hot banner tag on luxury */}
                {idx === 1 && (
                  <span className="absolute top-4 right-4 bg-xanhsm text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                    XE SUV SANG TRỌNG
                  </span>
                )}

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-2xl ${idx === 0 ? 'bg-xanhsm-light text-xanhsm' : 'bg-emerald-100 text-emerald-700'}`}>
                      <Car size={24} />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-lg text-slate-800">{fare.name}</h3>
                      <p className="text-xs text-slate-400 font-medium font-mono">{fare.vehicleInfo}</p>
                    </div>
                  </div>

                  {/* Price display tags */}
                  <div className="py-6 border-y border-dashed border-slate-200 my-6">
                    <span className="text-slate-400 text-xs font-semibold block uppercase tracking-wider">ĐƠN GIÁ CHUẨN</span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-4xl font-extrabold text-slate-950 font-mono tracking-tight">
                        {(fare.basePrice / 1000).toFixed(0)}k
                      </span>
                      <span className="text-slate-400 text-sm font-semibold">/ km</span>
                    </div>
                    <span className="text-[11px] text-slate-500 block mt-2">Đồng giá mở cửa: <strong>{fare.openingPrice.toLocaleString()}đ</strong> (cho 1km đầu)</span>
                  </div>

                  {/* Feature check list */}
                  <div className="space-y-3 pb-8">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">TIỆN ÍCH TRÊN XE</h4>
                    {fare.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-600">
                        <Check size={14} className="text-xanhsm shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a 
                  href="#interactive-playground"
                  className={`w-full text-center text-xs font-bold py-3.5 px-6 rounded-2xl transition-all block ${
                    idx === 0 
                      ? 'bg-slate-900 hover:bg-slate-950 text-white shadow-md' 
                      : 'bg-xanhsm hover:bg-xanhsm-dark text-white shadow-md shadow-xanhsm/15'
                  }`}
                >
                  ĐẶT LOẠI XE NÀY
                </a>
              </div>
            ))}
          </div>

          {/* Value Comparison Block */}
          <div className="bg-xanhsm-deep text-white rounded-3xl p-6 md:p-10 max-w-4xl mx-auto mt-12 shadow-xl relative overflow-hidden">
            {/* Ambient teal backdrop glow */}
            <div className="absolute right-0 bottom-0 top-0 w-1/2 bg-gradient-to-l from-xanhsm/20 to-transparent -z-0" />
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-2 space-y-3">
                <span className="w-fit bg-white/10 text-xanhsm font-bold text-[10px] uppercase tracking-widest px-2.5 py-1 rounded border border-white/10">BẠN CÓ BIẾT?</span>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight">Tại sao nên chuyển từ xe xăng truyền thống sang Xanh SM?</h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  Cùng mức giá cước cạnh tranh nhưng di chuyển bằng ô tô điện mang đến sự hoàn hảo tuyệt đối: Khử mùi xay xe triệt để, không rung lắc cơ học, động cơ vận hành cực êm, nhiều công nghệ thông minh đi kèm hành trình, đồng thời bảo vệ bầu không khí xanh tươi cho thế hệ con em chúng ta.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex flex-col justify-center items-center text-center">
                <div className="bg-emerald-400 p-2 text-slate-950 rounded-xl mb-3 shadow-md">
                  <Award size={20} />
                </div>
                <span className="text-[10px] text-emerald-300 font-extrabold uppercase tracking-wide">Giải pháp bảo vệ sức khỏe</span>
                <span className="text-xl font-bold mt-1">98% Khách hàng</span>
                <span className="text-[10px] text-white/60 mt-0.5">Xác nhận hài lòng và chấm 5 sao</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 5. BRAND STORY & CORE ADVANTAGES (ƯU ĐIỂM VƯỢT TRỘI) */}
      <section className="bg-slate-50 py-16 border-t border-slate-100" id="brand-story-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-xanhsm uppercase tracking-widest bg-xanhsm-light px-3.5 py-1.5 rounded-full inline-block">Giá Trị Cốt Lõi</span>
            <h2 className="text-3xl font-extrabold text-slate-950 mt-3 tracking-tight">{BRAND_STORY.title}</h2>
            <p className="text-slate-500 text-sm mt-2 leading-relaxed">
              {BRAND_STORY.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND_STORY.points.map((point, index) => {
              // Icon resolution based on static identifiers
              let IconComp = Leaf;
              if (point.icon === 'Cpu') IconComp = Cpu;
              if (point.icon === 'Star') IconComp = Star;
              if (point.icon === 'DollarSign') IconComp = DollarSign;

              return (
                <div 
                  key={index}
                  className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm text-left flex flex-col justify-between hover:shadow-md hover:border-xanhsm/10 transition-all duration-300"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-xanhsm/10 text-xanhsm flex items-center justify-center">
                      <IconComp size={20} />
                    </div>
                    <h3 className="font-bold text-base text-slate-900 tracking-tight">{point.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{point.desc}</p>
                  </div>
                  
                  {/* Subtle lower arrow indicator to prompt exploration */}
                  <div className="pt-4 flex items-center gap-1 text-[11px] font-bold text-xanhsm cursor-pointer group">
                    <span>Tìm hiểu thêm</span>
                    <ArrowRight size={11} className="group-hover:translate-x-1 duration-200" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 6. COLLAPSIBLE QUESTIONS / FAQ SECTION */}
      <section className="bg-white py-16" id="faq-section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-xanhsm uppercase tracking-widest bg-xanhsm-light px-3.5 py-1.5 rounded-full inline-block">Giải Đáp Thắc Mắc</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">Hành Khách Thường Hỏi</h2>
            <p className="text-slate-500 text-sm mt-2">
              Những thông tin tư vấn hữu ích phục vụ hành trình khám phám di chuyển xanh cùng Xanh SM.
            </p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx}
                  className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 font-bold text-slate-800 text-sm md:text-base cursor-pointer hover:bg-slate-100/50 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <HelpCircle size={18} className="text-xanhsm shrink-0" />
                      <span>{item.q}</span>
                    </span>
                    <ChevronDown size={18} className={`text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-slate-600 text-xs md:text-sm leading-relaxed border-t border-slate-100 font-normal">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 7. FOOTER SECTION */}
      <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-slate-900" id="main-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Logo & Corporate Summary */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-xanhsm flex items-center justify-center text-white font-black text-lg">
                <Leaf size={16} className="fill-white" />
              </div>
              <span className="font-black text-lg tracking-wider text-white">XANH SM</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Công ty Cổ phần Di chuyển Xanh và Thông minh GSM là đơn vị tiên phong trong lĩnh vực cho thuê phương tiện giao thông thông minh và đặt xe taxi thuần điện tại Việt Nam.
            </p>
            <div className="flex items-center gap-3 pt-2 text-slate-500 text-xs font-mono">
              <span>Hotline hỗ trợ:</span>
              <a href="tel:0328981582" className="text-xanhsm font-bold text-sm hover:underline">032 898 1582</a>
            </div>
          </div>

          {/* Quick link sections */}
          <div>
            <h4 className="font-bold text-sm text-slate-200 mb-4 tracking-wide uppercase">Giải pháp di chuyển</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#interactive-playground" className="hover:text-xanhsm transition-colors">Đặt Taxi Điện Xanh SM</a></li>
              <li><a href="#tariff-table-section" className="hover:text-xanhsm transition-colors font-medium text-xanhsm">Xanh SM Luxury SUV</a></li>
              <li><a href="#about-section" className="hover:text-xanhsm transition-colors">Dành cho khách hàng doanh nghiệp</a></li>
              <li><a href="#about-section" className="hover:text-xanhsm transition-colors">Gói cưới đi tỉnh trọn gói</a></li>
            </ul>
          </div>

          {/* Legal references */}
          <div>
            <h4 className="font-bold text-sm text-slate-200 mb-4 tracking-wide uppercase">Liên hệ & Pháp lý</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><span>Số ĐKKD: 01102543xx cấp bởi Sở Kế hoạch và Đầu tư Hà Nội</span></li>
              <li><span>Trụ sở chính: KĐT Vinhomes Ocean Park, Gia Lâm, Hà Nội</span></li>
              <li><a href="#" className="hover:text-xanhsm transition-colors">Điều khoản & Điều kiện hành trình</a></li>
              <li><a href="#" className="hover:text-xanhsm transition-colors">Chính sách bảo mật thông tin</a></li>
            </ul>
          </div>

        </div>

        {/* copyright subbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 mt-12 border-t border-slate-900/60 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2026 Xanh SM Việt Nam. All rights Reserved. Thiết kế và phát triển bởi Đội ngũ Công nghệ Điện.</p>
          <div className="flex gap-4">
            <span className="flex items-center gap-1 text-xanhsm font-medium"><ShieldCheck size={12} className="text-emerald-500" /> Bản quyền được bảo hộ</span>
            <span>|</span>
            <span className="hover:text-slate-300">GSM Global</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
