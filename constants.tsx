
import { Car, Package, LimoOption } from './types';

export const CARS: Car[] = [
  {
    id: 'c1',
    name: 'Toyota Corolla',
    type: 'Economic',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=800',
    pricePerDay: 45,
    specs: ['5 Seats', 'Automatic', 'Air Conditioning']
  },
  {
    id: 'c2',
    name: 'Honda Odyssey',
    type: 'Family',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800',
    pricePerDay: 75,
    specs: ['7 Seats', 'Spacious Cargo', 'Bluetooth']
  },
  {
    id: 'c3',
    name: 'Range Rover Sport',
    type: 'SUV',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    pricePerDay: 120,
    specs: ['AWD', 'Luxury Interior', 'Panoramic Roof']
  },
  {
    id: 'c4',
    name: 'Mercedes S-Class',
    type: 'Luxury',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800',
    pricePerDay: 250,
    specs: ['Executive Rear Seats', 'Ambient Lighting', 'Premium Audio']
  }
];

export const LIMO_OPTIONS: LimoOption[] = [
  {
    id: 'l1',
    name: 'Executive Sedan',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800',
    price: 80,
    capacity: '3 Passengers'
  },
  {
    id: 'l2',
    name: 'Luxury SUV',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    price: 120,
    capacity: '5 Passengers'
  },
  {
    id: 'l3',
    name: 'Stretch Limousine',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800',
    price: 250,
    capacity: '8 Passengers'
  },
  {
    id: 'l4',
    name: 'Sprinter VIP Van',
    image: 'https://images.unsplash.com/photo-1565043581454-041935607371?auto=format&fit=crop&q=80&w=800',
    price: 180,
    capacity: '12 Passengers'
  }
];

export const PACKAGES: Package[] = [
  {
    id: 'p1',
    title: 'Wonders of Egypt',
    image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&q=80&w=800',
    duration: '7 Days / 6 Nights',
    inclusions: ['4-Star Hotel', 'Private Guide', 'All Transfers'],
    price: 1299,
    itinerary: [
      { day: 1, activity: 'Arrival at Cairo Airport & Check-in' },
      { day: 2, activity: 'Pyramids of Giza & Sphinx Tour' },
      { day: 3, activity: 'Egyptian Museum & Old Cairo' },
      { day: 4, activity: 'Flight to Aswan & Nile Cruise Check-in' },
      { day: 5, activity: 'Philae Temple & High Dam Visit' },
      { day: 6, activity: 'Kom Ombo & Edfu Temples' },
      { day: 7, activity: 'Departure from Luxor Airport' }
    ]
  },
  {
    id: 'p2',
    title: 'Swiss Alps Escape',
    image: 'https://images.unsplash.com/photo-1530122622335-ad1069641de2?auto=format&fit=crop&q=80&w=800',
    duration: '5 Days / 4 Nights',
    inclusions: ['Mountain Resort', 'Train Pass', 'Breakfast Included'],
    price: 1850,
    itinerary: [
      { day: 1, activity: 'Arrival in Zurich & Scenic Train to Interlaken' },
      { day: 2, activity: 'Jungfraujoch - Top of Europe Trip' },
      { day: 3, activity: 'Lake Brienz Cruise & Iseltwald Visit' },
      { day: 4, activity: 'Lauterbrunnen Valley Waterfalls' },
      { day: 5, activity: 'Return to Zurich for Departure' }
    ]
  },
  {
    id: 'p3',
    title: 'Tropical Bali Retreat',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800',
    duration: '10 Days / 9 Nights',
    inclusions: ['Pool Villa', 'Wellness Retreat', 'Airport Pick-up'],
    price: 950,
    itinerary: [
      { day: 1, activity: 'Pick-up from Denpasar Airport' },
      { day: 2, activity: 'Ubud Sacred Monkey Forest' },
      { day: 3, activity: 'Tegalalang Rice Terrace & Coffee Plantation' },
      { day: 4, activity: 'Uluwatu Temple Sunset Tour' },
      { day: 5, activity: 'Relaxing Balinese Massage & Spa Day' },
      { day: 6, activity: 'Nusa Penida Boat Tour' },
      { day: 7, activity: 'Kelingking Beach Exploration' },
      { day: 8, activity: 'Seminyak Beach Day & Shopping' },
      { day: 9, activity: 'Farewell Dinner at Jimbaran Bay' },
      { day: 10, activity: 'Transfer back to Airport' }
    ]
  }
];
