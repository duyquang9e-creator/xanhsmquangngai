import { Landmark, FareInfo } from './types';

export const CITIES = [
  { id: 'QuangNgai', name: 'Quảng Ngãi' },
  { id: 'Hanoi', name: 'Hà Nội' },
  { id: 'HCMC', name: 'TP. Hồ Chí Minh' },
  { id: 'DN', name: 'Đà Nẵng' }
] as const;

export const LANDMARKS: Landmark[] = [
  // Quảng Ngãi
  { id: 'qn_ga', name: 'Ga Quảng Ngãi', x: 25, y: 45, city: 'QuangNgai' },
  { id: 'qn_vincom', name: 'Vincom Plaza Quảng Ngãi', x: 38, y: 52, city: 'QuangNgai' },
  { id: 'qn_thienan', name: 'Núi & Chùa Thiên Ấn', x: 48, y: 35, city: 'QuangNgai' },
  { id: 'qn_mykhe', name: 'Biển Mỹ Khê Quảng Ngãi', x: 74, y: 38, city: 'QuangNgai' },
  { id: 'qn_sonmy', name: 'Khu chứng tích Sơn Mỹ', x: 62, y: 30, city: 'QuangNgai' },
  { id: 'qn_saky', name: 'Cảng Sa Kỳ (Tàu đi Lý Sơn)', x: 82, y: 22, city: 'QuangNgai' },
  { id: 'qn_chulai', name: 'Sân bay Chu Lai', x: 45, y: 12, city: 'QuangNgai' },
  { id: 'qn_dungquat', name: 'Khu kinh tế Dung Quất', x: 70, y: 15, city: 'QuangNgai' },
  { id: 'qn_quangtruong', name: 'Quảng trường Đường Phạm Văn Đồng', x: 32, y: 62, city: 'QuangNgai' },
];

export const FARES: FareInfo[] = [
  {
    type: '4_seater',
    name: 'Xanh SM Taxi (4 chỗ)',
    basePrice: 12000,
    openingPrice: 12000,
    vehicleInfo: 'VinFast VF 5 Plus / VF e34',
    features: [
      'Không mùi xăng dầu, không tiếng ồn động cơ',
      'Động cơ điện sạch, bảo vệ môi trường tuyệt đối',
      'Tài xế đào tạo chỉn chu, phục vụ lịch sự và tận tâm',
      'Phù hợp di chuyển cá nhân, gia đình nhỏ hoặc đi làm hàng ngày'
    ]
  },
  {
    type: '7_seater',
    name: 'Xanh SM SUV (7 chỗ)',
    basePrice: 16000,
    openingPrice: 16000,
    vehicleInfo: 'VinFast VF 8 / VF 9 / Ludo 7 chỗ',
    features: [
      'Không gian cực kỳ rộng rãi, sang trọng đẳng cấp',
      'Xe SUV điện cao cấp của VinFast với hệ thống giảm xóc êm ái',
      'Đầy đủ tiện ích cao cấp trên xe, sạc điện thoại tiện lợi',
      'Phù hợp các chuyến công tác, đại gia đình hoặc di chuyển hành lý nhiều'
    ]
  }
];

export const MOCK_DRIVERS = [
  {
    name: 'Nguyễn Văn Hải',
    phone: '0987.234.xxx',
    licensePlate: '29A-345.89',
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' // Standard Asian male avatar placeholder or friendly driver look
  },
  {
    name: 'Phạm Minh Đức',
    phone: '0912.567.xxx',
    licensePlate: '30E-918.23',
    rating: 5.0,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    name: 'Trần Thị Thu Trang',
    phone: '0963.888.xxx',
    licensePlate: '51G-234.56',
    rating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  },
  {
    name: 'Lê Hoàng Dương',
    phone: '0945.712.xxx',
    licensePlate: '43A-888.99',
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150&auto=format&fit=crop&q=80'
  }
];

export const BRAND_STORY = {
  title: 'Xanh SM - Tiên Phong Di Chuyển Xanh',
  subtitle: 'Hãng taxi thuần điện đầu tiên tại Việt Nam, sử dụng hoàn toàn dòng xe điện thông minh VinFast sạch, không mùi, không tiếng ồn động cơ.',
  points: [
    {
      title: 'Xanh Lành Cho Môi Trường',
      desc: 'Giảm thiểu 100% khí thải trực tiếp ra môi trường. Mỗi chuyến đi của bạn góp phần chuyển đổi xanh, làm cho thành phố trong lành hơn.',
      icon: 'Leaf'
    },
    {
      title: 'Công Nghệ Tiên Phong',
      desc: 'Hệ thống gọi xe thông minh, thanh toán không chạm không tiền mặt cực kỳ thuận tiện, kiểm soát an toàn tối đa cho chuyến đi.',
      icon: 'Cpu'
    },
    {
      title: 'Dịch Vụ Chuẩn 5 Sao',
      desc: 'Đội ngũ tài xế được đào tạo chuẩn mực, thân thiện, hành xử lịch thiệp và luôn hỗ trợ bốc xếp hành lý cho hành khách.',
      icon: 'Star'
    },
    {
      title: 'Chi Phí Minh Bạch',
      desc: 'Giá cước niêm yết rõ ràng theo kilômét. Cam kết không tăng giá bất hợp lý trong giờ cao điểm hay điều kiện thời tiết hạn chế.',
      icon: 'DollarSign'
    }
  ]
};
