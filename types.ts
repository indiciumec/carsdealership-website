export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: 'Gasolina' | 'Híbrido' | 'Eléctrico' | 'Diesel';
  transmission: 'Automática' | 'Manual';
  image: string;
  category: 'SUV' | 'Sedán' | 'Deportivo' | 'Camioneta';
}

export interface FilterState {
  category: string;
  priceRange: [number, number];
  search: string;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  role: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}
