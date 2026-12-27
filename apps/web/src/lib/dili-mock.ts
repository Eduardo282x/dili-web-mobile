export type ServiceId = 'car' | 'moto' | 'delivery' | 'taxi';
export type RideServiceId = Exclude<ServiceId, 'taxi'>;
export type HistoryFilter = 'all' | RideServiceId;
export type PassengerId = 'yo' | 'laura' | 'mateo' | 'sofia';

export interface ServiceOption {
  id: ServiceId;
  name: string;
  description: string;
  price: string;
}

export interface Passenger {
  id: PassengerId;
  name: string;
  fullName: string;
}

export interface HistoryItem {
  id: string;
  passenger: string;
  destination: string;
  datetime: string;
  price: number;
  miles: number;
  service: RideServiceId;
}

export interface WalletMovement {
  id: string;
  title: string;
  datetime: string;
  amount: number;
  icon: 'card' | RideServiceId;
}

export interface ChatMessage {
  id: string;
  from: 'driver' | 'me';
  text: string;
  time: string;
}

export interface Subprofile {
  id: PassengerId;
  name: string;
  relation: string;
  phone: string;
  pickupNote: string;
}

export interface Promotion {
  id: string;
  title: string;
  subtitle: string;
  art: 'delivery' | 'moto';
  service: RideServiceId;
}

export const currentUser = {
  name: 'Carlos Mendoza',
  firstName: 'Carlos',
  phone: '+57 310 482 1904',
  rating: 4.92,
  miles: 1480,
  balance: 48500,
} as const;

export const serviceLabels: Record<ServiceId, string> = {
  car: 'Carro',
  moto: 'Moto',
  delivery: 'Envío',
  taxi: 'Taxímetro',
};

export const serviceOptions: ServiceOption[] = [
  {
    id: 'car',
    name: 'Carro',
    description: '4 pasajeros · Aire · 3 min',
    price: '$14.200',
  },
  {
    id: 'moto',
    name: 'Moto',
    description: '1 pasajero · Rápido · 2 min',
    price: '$8.500',
  },
  {
    id: 'delivery',
    name: 'Envío',
    description: 'Paquete hasta 10 kg · 4 min',
    price: '$9.200',
  },
  {
    id: 'taxi',
    name: 'Taxímetro',
    description: 'Cobro por tiempo · Haz diligencias, paga al terminar',
    price: '$0,50 / min',
  },
];

export const passengers: Passenger[] = [
  { id: 'yo', name: 'Yo', fullName: currentUser.name },
  { id: 'laura', name: 'Laura', fullName: 'Laura Gómez' },
  { id: 'mateo', name: 'Mateo', fullName: 'Mateo Mendoza' },
  { id: 'sofia', name: 'Sofía', fullName: 'Sofía Mendoza' },
];

export const activeTrip = {
  driver: {
    name: 'Andrés Ramírez',
    rating: 4.95,
    plate: 'KLM-482',
    car: 'Kia Picanto Blanco',
  },
  serviceLabel: 'Carro',
  priceLabel: '$14.200',
  paymentLabel: 'Saldo Dili',
  etaMinutes: 3,
  origin: 'Cra 15 #85-40',
  destination: 'Centro Comercial Andino',
} as const;

export const historyItems: HistoryItem[] = [
  {
    id: 'hist-1',
    passenger: 'Carlos Mendoza',
    destination: 'Aeropuerto El Dorado',
    datetime: 'Ayer · 6:40 a. m.',
    price: 38000,
    miles: 76,
    service: 'car',
  },
  {
    id: 'hist-2',
    passenger: 'Carlos Mendoza',
    destination: 'Oficina Calle 72',
    datetime: '12 mar · 8:15 a. m.',
    price: 8500,
    miles: 17,
    service: 'moto',
  },
  {
    id: 'hist-3',
    passenger: 'Laura Gómez',
    destination: 'Apartamento Laura · Torre 2',
    datetime: '10 mar · 3:20 p. m.',
    price: 9200,
    miles: 18,
    service: 'delivery',
  },
  {
    id: 'hist-4',
    passenger: 'Mateo Mendoza',
    destination: 'Colegio San José',
    datetime: '8 mar · 7:10 a. m.',
    price: 12000,
    miles: 24,
    service: 'car',
  },
  {
    id: 'hist-5',
    passenger: 'Carlos Mendoza',
    destination: 'Museo del Oro',
    datetime: '5 mar · 5:05 p. m.',
    price: 7500,
    miles: 15,
    service: 'moto',
  },
  {
    id: 'hist-6',
    passenger: 'Laura Gómez',
    destination: 'Terminal Salitre',
    datetime: '2 mar · 11:30 a. m.',
    price: 10500,
    miles: 21,
    service: 'delivery',
  },
];

export const walletMovements: WalletMovement[] = [
  {
    id: 'move-1',
    title: 'Recarga con tarjeta',
    datetime: 'Hoy · 9:10 a. m.',
    amount: 50000,
    icon: 'card',
  },
  {
    id: 'move-2',
    title: 'Viaje en Carro · Aeropuerto',
    datetime: 'Ayer · 6:40 a. m.',
    amount: -38000,
    icon: 'car',
  },
  {
    id: 'move-3',
    title: 'Viaje en Moto · Calle 72',
    datetime: '12 mar · 8:15 a. m.',
    amount: -8500,
    icon: 'moto',
  },
  {
    id: 'move-4',
    title: 'Envío · Rosales',
    datetime: '10 mar · 3:20 p. m.',
    amount: -9200,
    icon: 'delivery',
  },
  {
    id: 'move-5',
    title: 'Recarga Nequi',
    datetime: '8 mar · 8:05 p. m.',
    amount: 20000,
    icon: 'card',
  },
  {
    id: 'move-6',
    title: 'Viaje en Carro · Colegio San José',
    datetime: '8 mar · 7:10 a. m.',
    amount: -12000,
    icon: 'car',
  },
];

export const quickRechargeAmounts = [20000, 50000, 100000];

export const initialChatMessages: ChatMessage[] = [
  {
    id: 'chat-1',
    from: 'driver',
    text: 'Hola Carlos, ya voy en camino. Estoy a 3 minutos.',
    time: '10:12 a. m.',
  },
  {
    id: 'chat-2',
    from: 'me',
    text: 'Perfecto Andrés, te espero en la portería.',
    time: '10:13 a. m.',
  },
  {
    id: 'chat-3',
    from: 'driver',
    text: 'Listo, llevo el Kia Picanto blanco placa KLM-482.',
    time: '10:13 a. m.',
  },
];

export const quickReplies = [
  'Voy saliendo',
  'Estoy en la puerta',
  '¿Por dónde vienes?',
];

export const subprofiles: Subprofile[] = [
  {
    id: 'laura',
    name: 'Laura Gómez',
    relation: 'Esposa',
    phone: '+57 311 764 2210',
    pickupNote: 'Recoger en entrada principal',
  },
  {
    id: 'mateo',
    name: 'Mateo Mendoza',
    relation: 'Hijo',
    phone: '+57 315 903 4412',
    pickupNote: 'Colegio San José · Puerta Norte',
  },
  {
    id: 'sofia',
    name: 'Sofía Mendoza',
    relation: 'Hija',
    phone: '+57 318 220 8871',
    pickupNote: 'Academia de danza · Recepción',
  },
];

export const musicPreference = 'Suave';

export const promotions: Promotion[] = [
  {
    id: 'promo-delivery',
    title: '20% menos en tu primer envío',
    subtitle: 'Usa Dili Envíos hoy en toda la ciudad',
    art: 'delivery',
    service: 'delivery',
  },
  {
    id: 'promo-moto',
    title: 'Tu moto desde $8.500',
    subtitle: 'Rápido, económico y sin trancones',
    art: 'moto',
    service: 'moto',
  },
];
