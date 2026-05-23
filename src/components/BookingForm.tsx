import React, { useState, useEffect } from 'react';
import { Phone, User, MapPin, Target, Car, Clock, Sparkles, Navigation, Calendar, ShieldCheck, Zap } from 'lucide-react';
import { Landmark, Booking } from '../types';
import { CITIES, LANDMARKS, FARES, MOCK_DRIVERS } from '../data';

interface BookingFormProps {
  selectedCity: 'Hanoi' | 'HCMC' | 'DN' | 'QuangNgai';
  onChangeCity: (city: 'Hanoi' | 'HCMC' | 'DN' | 'QuangNgai') => void;
  pickupLandmark: Landmark | null;
  dropoffLandmark: Landmark | null;
  onSelectPickup: (landmark: Landmark) => void;
  onSelectDropoff: (landmark: Landmark) => void;
  onBook: (booking: Booking) => void;
  activeBooking: Booking | null;
  rebookData?: Booking | null;
}

export default function BookingForm({
  selectedCity,
  onChangeCity,
  pickupLandmark,
  dropoffLandmark,
  onSelectPickup,
  onSelectDropoff,
  onBook,
  activeBooking,
  rebookData
}: BookingFormProps) {
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [carType, setCarType] = useState<'4_seater' | '7_seater'>('4_seater');
  const [departureTime, setDepartureTime] = useState('Ngay bây giờ');
  const [customPickupText, setCustomPickupText] = useState('');
  const [customDropoffText, setCustomDropoffText] = useState('');
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDropoffSuggestions, setShowDropoffSuggestions] = useState(false);

  // Prefill fields when rebookData is selected
  useEffect(() => {
    if (rebookData) {
      setCustomerName(rebookData.customerName);
      setPhoneNumber(rebookData.phoneNumber);
      setCarType(rebookData.carType);
      setDepartureTime('Ngay bây giờ'); // Reset to now for their new journey
      setCustomPickupText(rebookData.pickup);
      setCustomDropoffText(rebookData.dropoff);

      // Initialize virtual landmarks for distance rendering
      onSelectPickup({
        id: 'rebook_pickup_' + Math.floor(Math.random() * 10000),
        name: rebookData.pickup,
        x: getDeterministicCoord(rebookData.pickup, true),
        y: getDeterministicCoord(rebookData.pickup, false),
        city: selectedCity
      });

      onSelectDropoff({
        id: 'rebook_dropoff_' + Math.floor(Math.random() * 10000),
        name: rebookData.dropoff,
        x: getDeterministicCoord(rebookData.dropoff, false),
        y: getDeterministicCoord(rebookData.dropoff, true),
        city: selectedCity
      });
    }
  }, [rebookData]);
  
  // Validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Filter landmarks by selected city
  const cityLandmarks = LANDMARKS.filter(item => item.city === selectedCity);

  // Sync inputs with parent state (when nodes are clicked in JourneyMap)
  useEffect(() => {
    if (pickupLandmark) {
      setCustomPickupText(pickupLandmark.name);
    } else {
      setCustomPickupText('');
    }
  }, [pickupLandmark]);

  useEffect(() => {
    if (dropoffLandmark) {
      setCustomDropoffText(dropoffLandmark.name);
    } else {
      setCustomDropoffText('');
    }
  }, [dropoffLandmark]);

  // Generates deterministic x,y coordinates so custom inputs map elegantly onto the real-time simulation map canvas
  const getDeterministicCoord = (input: string, isX: boolean): number => {
    if (!input) return 50;
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
      hash = input.charCodeAt(i) + ((hash << 5) - hash);
    }
    const min = 20;
    const max = 80;
    const range = max - min;
    const val = Math.abs(hash) % range;
    return min + val;
  };

  const handlePickupTextChange = (value: string) => {
    setCustomPickupText(value);
    if (errors.pickup) setErrors(prev => ({ ...prev, pickup: '' }));

    if (!value.trim()) {
      return;
    }

    // Attempt to match an existing predefined landmark
    const match = cityLandmarks.find(item => 
      item.name.toLowerCase().includes(value.trim().toLowerCase()) ||
      value.trim().toLowerCase().includes(item.name.toLowerCase())
    );

    if (match) {
      onSelectPickup(match);
    } else {
      // Fallback to custom virtual Landmark
      onSelectPickup({
        id: 'cust_pickup_' + value.trim().substring(0, 10),
        name: value.trim(),
        x: getDeterministicCoord(value.trim(), true),
        y: getDeterministicCoord(value.trim(), false),
        city: selectedCity
      });
    }
  };

  const handleDropoffTextChange = (value: string) => {
    setCustomDropoffText(value);
    if (errors.dropoff) setErrors(prev => ({ ...prev, dropoff: '' }));

    if (!value.trim()) {
      return;
    }

    // Attempt to match an existing predefined landmark
    const match = cityLandmarks.find(item => 
      item.name.toLowerCase().includes(value.trim().toLowerCase()) ||
      value.trim().toLowerCase().includes(item.name.toLowerCase())
    );

    if (match) {
      onSelectDropoff(match);
    } else {
      // Fallback to custom virtual Landmark
      onSelectDropoff({
        id: 'cust_dropoff_' + value.trim().substring(0, 10),
        name: value.trim(),
        x: getDeterministicCoord(value.trim(), false),
        y: getDeterministicCoord(value.trim(), true),
        city: selectedCity
      });
    }
  };

  // Calculate simulated distance using Euclidean formula scaled to realistic city dimensions
  const calculateDistance = (): number => {
    if (!pickupLandmark || !dropoffLandmark) return 0;
    const dx = pickupLandmark.x - dropoffLandmark.x;
    const dy = pickupLandmark.y - dropoffLandmark.y;
    // Scale Euclidean distance from percentage to km (roughly 1.2x to 25 km max in city scales)
    const baseDistance = Math.sqrt(dx * dx + dy * dy);
    const scaledDistance = (baseDistance * 0.35) + 2.0; // minimum 2km, proportional factor
    return Math.round(scaledDistance * 10) / 10; // round to 1 decimal place
  };

  const distance = calculateDistance();
  const ratePerKm = carType === '4_seater' ? 12000 : 16000;
  const estimatedPrice = distance * ratePerKm;

  // Form submission handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!customerName.trim()) {
      newErrors.customerName = 'Vui lòng nhập tên khách hàng';
    } else if (customerName.trim().length < 2) {
      newErrors.customerName = 'Tên khách hàng phải từ 2 ký tự';
    }

    const vnPhoneRegex = /^(0[3|5|7|8|9])+([0-9]{8})$/;
    if (!phoneNumber) {
      newErrors.phoneNumber = 'Vui lòng nhập số điện thoại';
    } else if (!vnPhoneRegex.test(phoneNumber.replace(/\s/g, ''))) {
      newErrors.phoneNumber = 'Số điện thoại Việt Nam không hợp lệ (ví dụ: 0912345678)';
    }

    if (!customPickupText.trim()) {
      newErrors.pickup = 'Vui lòng nhập địa điểm đón';
    }

    if (!customDropoffText.trim()) {
      newErrors.dropoff = 'Vui lòng nhập địa điểm đến';
    } else if (customPickupText.trim().toLowerCase() === customDropoffText.trim().toLowerCase()) {
      newErrors.dropoff = 'Địa điểm đến không được trùng với địa điểm đón';
    }

    if (!departureTime.trim()) {
      newErrors.departureTime = 'Vui lòng nhập giờ xuất phát';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    // Pick a random mock driver for realistic simulation
    const randomDriver = MOCK_DRIVERS[Math.floor(Math.random() * MOCK_DRIVERS.length)];

    const booking: Booking = {
      id: `GSM-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customerName.trim(),
      phoneNumber: phoneNumber.trim(),
      pickup: customPickupText.trim(),
      dropoff: customDropoffText.trim(),
      carType,
      departureTime: departureTime.trim(),
      distance,
      price: estimatedPrice,
      status: 'pending',
      driver: randomDriver
    };

    onBook(booking);
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 md:p-8 flex flex-col justify-between h-full relative overflow-hidden" id="booking-form-card">
      {/* Glow highlight top accent banner */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-xanhsm" />

      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-xanhsm-light text-xanhsm flex items-center justify-center font-bold text-lg shadow-sm">
            ⚡
          </div>
          <div>
            <h3 className="font-bold text-xl text-slate-800 tracking-tight">Đặt Xe Trực Tuyến</h3>
            <p className="text-xs text-slate-500 mt-0.5">Đặt xe chỉ trong 30 giây - An toàn - Nhanh chóng</p>
          </div>
        </div>

        {/* Booking Interactive Input Fields */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Customer Name */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <User size={13} className="text-slate-400" />
              <span>Tên khách hàng <span className="text-red-500">*</span></span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  if (errors.customerName) setErrors({ ...errors, customerName: '' });
                }}
                placeholder="Nhập họ và tên đầy đủ"
                disabled={!!activeBooking}
                className={`w-full bg-slate-50 border leading-none px-4 py-3 pl-11 rounded-xl text-sm transition-all focus:outline-none focus:bg-white focus:ring-2 focus:ring-xanhsm/20 ${
                  errors.customerName ? 'border-red-500 text-red-900 bg-red-50/10' : 'border-slate-200 focus:border-xanhsm'
                } disabled:opacity-60 disabled:cursor-not-allowed`}
              />
              <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
            {errors.customerName && <p className="text-red-500 text-xs mt-1 pl-1">{errors.customerName}</p>}
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Phone size={13} className="text-slate-400" />
              <span>Số điện thoại <span className="text-red-500">*</span></span>
            </label>
            <div className="relative">
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value);
                  if (errors.phoneNumber) setErrors({ ...errors, phoneNumber: '' });
                }}
                placeholder="Ví dụ: 0912345678"
                disabled={!!activeBooking}
                className={`w-full bg-slate-50 border leading-none px-4 py-3 pl-11 rounded-xl text-sm transition-all focus:outline-none focus:bg-white focus:ring-2 focus:ring-xanhsm/20 ${
                  errors.phoneNumber ? 'border-red-500 text-red-900 bg-red-50/10' : 'border-slate-200 focus:border-xanhsm'
                } disabled:opacity-60 disabled:cursor-not-allowed`}
              />
              <Phone size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
            {errors.phoneNumber && <p className="text-red-500 text-xs mt-1 pl-1">{errors.phoneNumber}</p>}
          </div>

          {/* Pickup and Dropoff Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Pickup Node */}
            <div className="relative">
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <MapPin size={13} className="text-emerald-500" />
                <span>Địa điểm đón <span className="text-red-500">*</span></span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={customPickupText}
                  onChange={(e) => handlePickupTextChange(e.target.value)}
                  onFocus={() => {
                    setShowPickupSuggestions(true);
                    setShowDropoffSuggestions(false);
                  }}
                  onBlur={() => setTimeout(() => setShowPickupSuggestions(false), 220)}
                  placeholder="Nhập địa điểm đón (ví dụ: Ga Quảng Ngãi)"
                  disabled={!!activeBooking}
                  className={`w-full bg-slate-50 border leading-none px-4 py-3 pl-11 rounded-xl text-sm transition-all focus:outline-none focus:bg-white focus:ring-2 focus:ring-xanhsm/20 ${
                    errors.pickup ? 'border-red-500 text-red-900 bg-red-50/10' : 'border-slate-200 focus:border-xanhsm'
                  } disabled:opacity-60 disabled:cursor-not-allowed`}
                />
                <MapPin size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500" />
                {customPickupText && !activeBooking && (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomPickupText('');
                      setShowPickupSuggestions(true);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer text-xs"
                  >
                    ✕
                  </button>
                )}
              </div>
              {errors.pickup && <p className="text-red-500 text-xs mt-1 pl-1">{errors.pickup}</p>}

              {/* Suggestions Dropdown for Pickup */}
              {showPickupSuggestions && !activeBooking && (
                <div className="absolute z-30 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-lg max-h-52 overflow-y-auto py-1">
                  <div className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider text-slate-400 bg-slate-50">
                    Gợi ý địa điểm đón phổ biến Quảng Ngãi
                  </div>
                  {cityLandmarks.map((landmark) => (
                    <button
                      key={landmark.id}
                      type="button"
                      onMouseDown={() => {
                        setCustomPickupText(landmark.name);
                        onSelectPickup(landmark);
                        setShowPickupSuggestions(false);
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs hover:bg-slate-50 text-slate-700 flex items-center justify-between border-b border-slate-50 last:border-0"
                    >
                      <span>{landmark.name}</span>
                      <span className="text-[10px] text-xanhsm bg-xanhsm-light font-bold px-1.5 py-0.5 rounded">Mốc chính</span>
                    </button>
                  ))}
                  <div className="p-2 text-center text-[10px] text-slate-400 border-t border-slate-100 bg-slate-50/50">
                    Hoặc tự nhập bất kỳ địa điểm đón của bạn
                  </div>
                </div>
              )}
            </div>

            {/* Dropoff Node */}
            <div className="relative">
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Target size={13} className="text-red-500" />
                <span>Địa điểm đến <span className="text-red-500">*</span></span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={customDropoffText}
                  onChange={(e) => handleDropoffTextChange(e.target.value)}
                  onFocus={() => {
                    setShowDropoffSuggestions(true);
                    setShowPickupSuggestions(false);
                  }}
                  onBlur={() => setTimeout(() => setShowDropoffSuggestions(false), 220)}
                  placeholder="Nhập địa điểm đến (ví dụ: Biển Mỹ Khê)"
                  disabled={!!activeBooking}
                  className={`w-full bg-slate-50 border leading-none px-4 py-3 pl-11 rounded-xl text-sm transition-all focus:outline-none focus:bg-white focus:ring-2 focus:ring-xanhsm/20 ${
                    errors.dropoff ? 'border-red-500 text-red-900 bg-red-50/10' : 'border-slate-200 focus:border-xanhsm'
                  } disabled:opacity-60 disabled:cursor-not-allowed`}
                />
                <Target size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500" />
                {customDropoffText && !activeBooking && (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomDropoffText('');
                      setShowDropoffSuggestions(true);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer text-xs"
                  >
                    ✕
                  </button>
                )}
              </div>
              {errors.dropoff && <p className="text-red-500 text-xs mt-1 pl-1">{errors.dropoff}</p>}

              {/* Suggestions Dropdown for Dropoff */}
              {showDropoffSuggestions && !activeBooking && (
                <div className="absolute z-20 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-lg max-h-52 overflow-y-auto py-1">
                  <div className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider text-slate-400 bg-slate-50">
                    Gợi ý địa điểm đến phổ biến Quảng Ngãi
                  </div>
                  {cityLandmarks.map((landmark) => (
                    <button
                      key={landmark.id}
                      type="button"
                      onMouseDown={() => {
                        setCustomDropoffText(landmark.name);
                        onSelectDropoff(landmark);
                        setShowDropoffSuggestions(false);
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs hover:bg-slate-50 text-slate-700 flex items-center justify-between border-b border-slate-50 last:border-0"
                    >
                      <span>{landmark.name}</span>
                      <span className="text-[10px] text-red-500 bg-red-50 font-bold px-1.5 py-0.5 rounded">Mốc chính</span>
                    </button>
                  ))}
                  <div className="p-2 text-center text-[10px] text-slate-400 border-t border-slate-100 bg-slate-50/50">
                    Hoặc tự nhập bất kỳ địa điểm đến của bạn
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Vehicle Type Choice & Departure Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Vehicle Type (4-seater / 7-seater) */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Car size={13} className="text-slate-400" />
                <span>Loại xe <span className="text-red-500">*</span></span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (activeBooking) return;
                    setCarType('4_seater');
                  }}
                  disabled={!!activeBooking}
                  className={`py-2.5 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                    carType === '4_seater'
                      ? 'border-xanhsm bg-xanhsm-light text-xanhsm-deep font-bold ring-2 ring-xanhsm/15'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  } disabled:opacity-50`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Xanh SM 4 Chỗ</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (activeBooking) return;
                    setCarType('7_seater');
                  }}
                  disabled={!!activeBooking}
                  className={`py-2.5 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                    carType === '7_seater'
                      ? 'border-xanhsm bg-xanhsm-light text-xanhsm-deep font-bold ring-2 ring-xanhsm/15'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  } disabled:opacity-50`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                  <span>Luxury SUV 7 Chỗ</span>
                </button>
              </div>
            </div>

            {/* Departure Time */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Clock size={13} className="text-slate-400" />
                <span>Giờ xuất phát <span className="text-red-500">*</span></span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={departureTime}
                  onChange={(e) => {
                    setDepartureTime(e.target.value);
                    if (errors.departureTime) setErrors({ ...errors, departureTime: '' });
                  }}
                  placeholder="Ví dụ: Ngay bây giờ, 10h tối..."
                  disabled={!!activeBooking}
                  className={`w-full bg-slate-50 border px-4 py-3 rounded-xl text-sm transition-all focus:outline-none focus:bg-white focus:ring-2 focus:ring-xanhsm/20 ${
                    errors.departureTime ? 'border-red-500 text-red-900 font-medium' : 'border-slate-200 focus:border-xanhsm text-slate-800'
                  } disabled:opacity-60 disabled:cursor-not-allowed`}
                />
              </div>
              {errors.departureTime && <p className="text-red-500 text-xs mt-1 pl-1">{errors.departureTime}</p>}
              
              {/* Departure time suggestions preset badges */}
              {!activeBooking && (
                <div className="flex flex-wrap gap-1 mt-1.5 pb-1">
                  {['Ngay bây giờ', 'Sau 10 phút', 'Sau 30 phút', 'Sáng mai'].map((timePreset) => (
                    <button
                      key={timePreset}
                      type="button"
                      onClick={() => {
                        setDepartureTime(timePreset);
                        if (errors.departureTime) setErrors({ ...errors, departureTime: '' });
                      }}
                      className="text-[10px] font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors px-2 py-0.5 rounded-full"
                    >
                      {timePreset}
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Real-time Transparency Bill Calculation Widget */}
          {pickupLandmark && dropoffLandmark && (
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 mt-2 transform animate-[slideUp_0.3s_ease] outline-1 outline-xanhsm/20">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 pb-2 border-b border-dashed border-slate-200">
                <span className="flex items-center gap-1">
                  <Navigation size={12} className="text-xanhsm" />
                  <span>Dự toán lộ trình</span>
                </span>
                <span className="text-xanhsm font-bold font-mono">Xanh SM Transit</span>
              </div>
              
              <div className="space-y-1.5 text-xs text-slate-600 mt-2.5">
                <div className="flex justify-between">
                  <span>Khoảng cách tạm tính:</span>
                  <span className="font-semibold text-slate-800 font-mono">{distance.toFixed(1)} km</span>
                </div>
                <div className="flex justify-between">
                  <span>Đơn giá loại xe ({carType === '4_seater' ? '4 chỗ' : '7 chỗ'}):</span>
                  <span className="font-semibold text-slate-800 font-mono">{ratePerKm.toLocaleString()}đ/km</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-800 pt-2 border-t border-slate-100 mt-2">
                  <span className="flex items-center gap-1 text-xanhsm-deep">
                    <Sparkles size={14} className="text-xanhsm animate-pulse" />
                    <span>Tổng cước ước tính:</span>
                  </span>
                  <span className="text-xanhsm-deep text-base font-bold font-mono">
                    {estimatedPrice.toLocaleString('vi-VN')} VNĐ
                  </span>
                </div>
              </div>
              
              <div className="text-[10px] text-slate-400 italic mt-2.5 flex items-center gap-1">
                <ShieldCheck size={11} className="text-emerald-500" />
                <span>Giá đã bao gồm VAT và cam kết KHÔNG phụ phí ẩn.</span>
              </div>
            </div>
          )}

          {/* Action Trigger Button */}
          <div className="pt-3">
            {!activeBooking ? (
              <button
                type="submit"
                className="w-full bg-xanhsm hover:bg-xanhsm-dark text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg hover:shadow-xl hover:shadow-xanhsm/20 cursor-pointer flex items-center justify-center gap-2"
              >
                <Zap size={18} className="fill-white animate-pulse" />
                <span className="tracking-wide">TIẾN HÀNH ĐẶT XE XANH</span>
              </button>
            ) : (
              <div className="p-4 bg-xanhsm/10 border border-xanhsm/30 rounded-2xl text-center">
                <div className="flex items-center justify-center gap-2 text-xanhsm-deep font-bold text-sm mb-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-xanhsm opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-xanhsm"></span>
                  </span>
                  <span>MÔ PHỎNG HÀNH TRÌNH ĐANG CHẠY</span>
                </div>
                <p className="text-slate-500 text-xs">Hãy xem tiến độ di chuyển của phương tiện trực tiếp trên bản đồ bên cạnh.</p>
              </div>
            )}
          </div>

        </form>
      </div>

      {/* Corporate trust and badges */}
      <div className="text-slate-400 text-[11px] text-center mt-6 pt-4 border-t border-slate-50 flex items-center justify-center gap-6">
        <span className="flex items-center gap-1 font-medium"><ShieldCheck size={13} className="text-emerald-500" /> 100% Bảo Hiểm Chuyến Đi</span>
        <span className="flex items-center gap-1 font-medium"><Sparkles size={13} className="text-xanhsm" /> Tài Xế Đạt Chuẩn 5★</span>
      </div>
    </div>
  );
}
