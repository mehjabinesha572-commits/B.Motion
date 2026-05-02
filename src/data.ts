export interface Car {
  id: string;
  name: string;
  price: number;
  brand: string;
  fuel: string;
  image: string;
  specs: {
    engine: string;
    transmission: string;
    mileage: string;
    year: number;
  };
}

export const cars: Car[] = [
  {
    id: "1",
    name: "2016 Mercedes-Benz E-Class",
    price: 7200000,
    brand: "Mercedes",
    fuel: "Petrol",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80",
    specs: {
      engine: "2.0L Turbo",
      transmission: "Automatic",
      mileage: "45,000 km",
      year: 2016,
    }
  },
  {
    id: "2",
    name: "2010 Toyota Prado",
    price: 5900000,
    brand: "Toyota",
    fuel: "Diesel",
    image: "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=800&q=80",
    specs: {
      engine: "3.0L Turbo Diesel",
      transmission: "Automatic",
      mileage: "85,000 km",
      year: 2010,
    }
  },
  {
    id: "3",
    name: "2018 Honda Civic",
    price: 3500000,
    brand: "Honda",
    fuel: "Petrol",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=800&q=80",
    specs: {
      engine: "1.5L Turbo",
      transmission: "CVT",
      mileage: "30,000 km",
      year: 2018,
    }
  },
  {
    id: "4",
    name: "2015 BMW X5",
    price: 6500000,
    brand: "BMW",
    fuel: "Diesel",
    image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=800&q=80",
    specs: {
      engine: "3.0L TwinPower Turbo",
      transmission: "Automatic",
      mileage: "60,000 km",
      year: 2015,
    }
  },
  {
    id: "5",
    name: "2020 Toyota Corolla",
    price: 2800000,
    brand: "Toyota",
    fuel: "Petrol",
    image: "https://images.unsplash.com/photo-1629897048514-3dd741ed1810?auto=format&fit=crop&w=800&q=80",
    specs: {
      engine: "1.8L Hybrid",
      transmission: "CVT",
      mileage: "15,000 km",
      year: 2020,
    }
  }
];

export interface Driver {
  id: string;
  name: string;
  location: string;
  price: number;
  experience: string;
  image: string;
  rating: number;
}

export const drivers: Driver[] = [
  { id: "1", name: "Rahim Uddin", location: "Dhaka", price: 500, experience: "5 years", rating: 4.8, image: "https://images.unsplash.com/photo-1544168190-79c154273140?auto=format&fit=crop&w=150&q=80" },
  { id: "2", name: "Karim Mia", location: "Gazipur", price: 400, experience: "3 years", rating: 4.5, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80" },
  { id: "3", name: "Sirajul Islam", location: "Chattogram", price: 600, experience: "8 years", rating: 4.9, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" },
  { id: "4", name: "Abdul Ali", location: "Dhaka", price: 450, experience: "4 years", rating: 4.6, image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80" },
];

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'BDT',
    maximumFractionDigits: 0,
  }).format(amount);
};
