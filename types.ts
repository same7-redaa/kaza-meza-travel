
export enum ServiceType {
  CAR_RENTAL = 'Car Rental',
  LIMOUSINE = 'Limousine',
  TRIP_PACKAGE = 'Trip Package'
}

export interface Car {
  id: string;
  name: string;
  type: 'Economic' | 'Family' | 'SUV' | 'Luxury';
  image: string;
  pricePerDay: number;
  specs: string[];
}

export interface Package {
  id: string;
  title: string;
  image: string;
  duration: string;
  inclusions: string[];
  price: number;
  itinerary: { day: number; activity: string }[];
}

export interface LimoOption {
  id: string;
  name: string;
  image: string;
  price: number;
  capacity: string;
}
