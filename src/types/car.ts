export interface CarComponentStep {
  id: string;
  title: string;
  subTitle: string;
  assemblyPercentage: number; // 0 to 100
  description: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  explodedPartOffset: {
    chassis: [number, number, number];
    powertrain: [number, number, number];
    suspension: [number, number, number];
    wheels: [number, number, number];
    interior: [number, number, number];
    bodywork: [number, number, number];
    doors: [number, number, number];
    lights: [number, number, number];
  };
}

export interface CarColorOption {
  id: string;
  name: string;
  hex: string;
  finish: 'matte' | 'metallic' | 'gloss' | 'satin';
  accentHex: string;
}

export interface LuxuryCar {
  id: string;
  name: string;
  tagline: string;
  category: 'Hyper GT' | 'Pure Electric' | 'Open Roadster';
  price: string;
  topSpeed: string;
  acceleration: string;
  horsepower: string;
  torque: string;
  weight: string;
  rangeOrFuel: string;
  description: string;
  primaryColor: string;
  availableColors: CarColorOption[];
  components: CarComponentStep[];
}

export interface ReservationDetails {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  selectedColor: CarColorOption;
  carModel: LuxuryCar;
  deliveryYear: string;
  preferredContactMethod: 'Email' | 'Phone' | 'Concierge Visit';
  specialRequests: string;
}
