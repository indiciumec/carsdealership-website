import { Car, Review } from './types';

export const MOCK_INVENTORY: Car[] = [
  {
    id: '1',
    make: 'Mercedes-Benz',
    model: 'GLC 300 Coupé',
    year: 2024,
    price: 65000,
    mileage: 1200,
    fuelType: 'Híbrido',
    transmission: 'Automática',
    image: 'https://picsum.photos/seed/mercedes/800/600',
    category: 'SUV'
  },
  {
    id: '2',
    make: 'Tesla',
    model: 'Model S Plaid',
    year: 2023,
    price: 95000,
    mileage: 5000,
    fuelType: 'Eléctrico',
    transmission: 'Automática',
    image: 'https://picsum.photos/seed/tesla/800/600',
    category: 'Sedán'
  },
  {
    id: '3',
    make: 'Porsche',
    model: '911 Carrera S',
    year: 2022,
    price: 135000,
    mileage: 8500,
    fuelType: 'Gasolina',
    transmission: 'Automática',
    image: 'https://picsum.photos/seed/porsche/800/600',
    category: 'Deportivo'
  },
  {
    id: '4',
    make: 'BMW',
    model: 'X5 M Competition',
    year: 2023,
    price: 105000,
    mileage: 3400,
    fuelType: 'Gasolina',
    transmission: 'Automática',
    image: 'https://picsum.photos/seed/bmw/800/600',
    category: 'SUV'
  },
  {
    id: '5',
    make: 'Audi',
    model: 'e-tron GT',
    year: 2024,
    price: 110000,
    mileage: 500,
    fuelType: 'Eléctrico',
    transmission: 'Automática',
    image: 'https://picsum.photos/seed/audi/800/600',
    category: 'Deportivo'
  },
  {
    id: '6',
    make: 'Toyota',
    model: 'Land Cruiser 300',
    year: 2023,
    price: 88000,
    mileage: 15000,
    fuelType: 'Diesel',
    transmission: 'Automática',
    image: 'https://picsum.photos/seed/toyota/800/600',
    category: 'Camioneta'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Carlos Mendoza",
    role: "Empresario",
    rating: 5,
    comment: "La atención en AutoElite es incomparable. Encontraron exactamente el modelo que buscaba y el proceso fue transparente."
  },
  {
    id: 2,
    name: "Sofia Andrade",
    role: "Arquitecta",
    rating: 5,
    comment: "El mejor servicio post-venta de la ciudad. Mi nuevo vehículo eléctrico es una maravilla. 100% recomendados."
  },
  {
    id: 3,
    name: "Roberto Noboa",
    role: "Inversionista",
    rating: 5,
    comment: "Profesionalismo puro. Desde la prueba de manejo hasta la entrega de llaves, todo fue una experiencia de lujo."
  }
];
