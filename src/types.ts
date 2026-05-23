export interface Booking {
  id: string;
  customerName: string;
  phoneNumber: string;
  pickup: string;
  dropoff: string;
  carType: '4_seater' | '7_seater';
  departureTime: string;
  distance: number; // in km
  price: number; // in VND
  status: 'pending' | 'driver_assigned' | 'en_route' | 'arrived' | 'completed';
  driver?: {
    name: string;
    phone: string;
    licensePlate: string;
    rating: number;
    avatar: string;
  };
}

export interface Landmark {
  id: string;
  name: string;
  x: number; // 0-100 percentage layout coordinate
  y: number; // 0-100 percentage layout coordinate
  city: 'Hanoi' | 'HCMC' | 'DN' | 'QuangNgai';
}

export interface FareInfo {
  type: '4_seater' | '7_seater';
  name: string;
  basePrice: number; // price per km
  openingPrice: number; // opening 1km price
  vehicleInfo: string;
  features: string[];
}
