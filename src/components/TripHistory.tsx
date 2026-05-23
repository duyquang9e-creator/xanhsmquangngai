import React from 'react';
import { Clock, MapPin, Target, Trash2, RotateCcw, ShieldCheck, Car, Star } from 'lucide-react';
import { Booking } from '../types';

interface TripHistoryProps {
  history: Booking[];
  onRebook: (trip: Booking) => void;
  onDeleteTrip: (id: string) => void;
  onClearHistory: () => void;
}

export default function TripHistory({
  history,
  onRebook,
  onDeleteTrip,
  onClearHistory
}: TripHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-8 text-center space-y-4">
        <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto">
          <Clock size={24} />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-sm text-slate-700">Chưa có lịch sử chuyến đi</h4>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            Hành trình di chuyển của bạn sau khi khởi tạo thành công sẽ được tự động lưu trữ tại đây tiện cho việc theo dõi & đặt lại.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-6 md:p-8 space-y-6 relative overflow-hidden" id="trip-history-card">
      {/* Top visual green accent line */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-emerald-500/80" />

      {/* Header section with Clear all button */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
            <Clock size={18} />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-800 tracking-tight flex items-center gap-1.5">
              <span>Lịch Sử Chuyển Đi</span>
              <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full select-none">
                {history.length}
              </span>
            </h3>
            <p className="text-[10px] text-slate-400 font-medium">Danh sách các hành trình xanh đã đặt tại Quảng Ngãi</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClearHistory}
          className="text-xs font-bold text-red-500 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 cursor-pointer"
        >
          <Trash2 size={13} />
          <span className="hidden sm:inline">Xóa tất cả</span>
        </button>
      </div>

      {/* Scrollable list of previous bookings */}
      <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1 scrollbar-thin">
        {history.map((trip) => (
          <div
            key={trip.id}
            className="group relative bg-slate-50 hover:bg-white border hover:border-emerald-500/20 rounded-2xl p-4 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            {/* Header info bar */}
            <div className="flex justify-between items-start gap-4 pb-2 border-b border-slate-100/80">
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Mã chuyến:</span>
                <span className="font-mono text-xs font-black text-slate-800 ml-1 bg-slate-200/50 px-1.5 py-0.5 rounded">
                  {trip.id}
                </span>
                <span className="text-[10px] text-emerald-600 font-semibold bg-emerald-100 px-2 py-0.5 rounded ml-2">
                  Đã đặt
                </span>
              </div>
              <div className="text-right text-[10px] font-semibold text-slate-500 flex items-center gap-1">
                <Clock size={10} />
                <span>{trip.departureTime}</span>
              </div>
            </div>

            {/* Travel route display with dot link styling */}
            <div className="relative pl-7 py-3 space-y-2 mt-1">
              {/* Connecting line between the two travel nodes */}
              <div className="absolute left-3.5 top-5 bottom-5 w-0.5 border-l border-dashed border-slate-300" />

              {/* Pickup node */}
              <div className="relative">
                <div className="absolute -left-5 top-0.5 w-3.5 h-3.5 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-500 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                </div>
                <div className="text-xs font-semibold text-slate-800 line-clamp-1">
                  Đón: <span className="font-normal text-slate-600">{trip.pickup}</span>
                </div>
              </div>

              {/* Dropoff node */}
              <div className="relative">
                <div className="absolute -left-5 top-0.5 w-3.5 h-3.5 bg-red-50 text-red-600 rounded-full border border-red-500 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                </div>
                <div className="text-xs font-semibold text-slate-800 line-clamp-1">
                  Đến: <span className="font-normal text-slate-600">{trip.dropoff}</span>
                </div>
              </div>
            </div>

            {/* Price estimation, driver assigned detail, and action controls */}
            <div className="pt-2 border-t border-slate-100/80 flex flex-col sm:flex-row justify-between items-center gap-3 mt-1 bg-slate-100/30 p-2.5 rounded-xl">
              <div className="flex items-center gap-2.5 self-start sm:self-center">
                {trip.driver ? (
                  <div className="flex items-center gap-2">
                    <img
                      src={trip.driver.avatar}
                      alt={trip.driver.name}
                      className="w-10 h-10 rounded-full object-cover border border-xanhsm"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-xs text-slate-800">{trip.driver.name}</h4>
                      <p className="text-[10px] text-slate-500 font-mono">{trip.driver.licensePlate}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Car size={13} />
                    <span>Đang điều xe...</span>
                  </div>
                )}
              </div>

              {/* Trip stats & interactions */}
              <div className="flex sm:flex-col items-end justify-between w-full sm:w-auto mt-2 sm:mt-0">
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 block">Cước phí:</span>
                  <span className="text-sm font-black text-xanhsm font-mono leading-none">
                    {trip.price.toLocaleString()}đ
                  </span>
                </div>
              </div>
            </div>

            {/* Hover overlay trigger buttons */}
            <div className="flex justify-end gap-2 mt-3 pt-2.5 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onDeleteTrip(trip.id)}
                className="text-xs text-slate-400 hover:text-red-500 p-2 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                title="Xóa khỏi lịch sử"
              >
                <Trash2 size={14} />
              </button>
              <button
                type="button"
                onClick={() => onRebook(trip)}
                className="flex items-center gap-1 bg-xanhsm hover:bg-xanhsm-dark text-white text-[11px] font-bold py-2 px-3.5 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>Đặt lại chuyến này</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-[10px] text-center text-slate-400 flex items-center justify-center gap-1 mt-2">
        <ShieldCheck size={11} className="text-emerald-500" />
        <span>Lịch sử được lưu an toàn trên trình duyệt cá nhân của bạn.</span>
      </div>
    </div>
  );
}
