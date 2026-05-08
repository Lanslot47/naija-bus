import { Bus } from './types';

export const NIGERIAN_STATES = [
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Edo',
  'Ekiti',
  'Enugu',
  'Abuja',
  'Gombe',
  'Imo',
  'Jigawa',
  'Kaduna',
  'Kano',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Kwara',
  'Lagos',
  'Nasarawa',
  'Niger',
  'Ogun',
  'Ondo',
  'Osun',
  'Oyo',
  'Plateau',
  'Rivers',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
];

const BUS_COMPANIES = [
  'GUO Transport',
  'Peace Mass Transit',
  'ABC Transport',
  'Chisco Transport',
  'God is Good Motors',
  'Cross Country',
  'Young Shall Grow',
];

export function generateBuses(departure: string, destination: string): Bus[] {
  const seed = `${departure}-${destination}`;
  const count = 3 + (seed.length % 3);
  const buses: Bus[] = [];

  for (let i = 0; i < count; i++) {
    const hour = 6 + i * 3;
    const arrHour = hour + 4 + (i % 3);
    const pricePerSeat = 8000 + (i * 2500);
    const totalSeats = 45;

    const takenCount = 5 + ((seed.length * 7 + i * 13) % 20);
    const availableSeats = totalSeats - takenCount;

    buses.push({
      _id: `bus-${i}-${seed.length}`,
      name: BUS_COMPANIES[i % BUS_COMPANIES.length],
      departureTime: `${hour.toString().padStart(2, '0')}:00`,
      arrivalTime: `${arrHour.toString().padStart(2, '0')}:00`,
      totalSeats,
      availableSeats,
      pricePerSeat,
      route: {
        from: departure,
        to: destination,
      },
    });
  }

  return buses;
}