export interface Car {
  id: string;
  name: string;
  brand: string;
  type: string;
  price: number;
  image: string;
  fuel: string;
  transmission: string;
  seats: number;
  rating: number;
  reviews: number;
  description: string;
  features: string[];
}

export const CARS: Car[] = [
  {
    id: "1",
    name: "Model S Plaid",
    brand: "Tesla",
    type: "Berline Luxe",
    price: 35000,
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=1000&auto=format&fit=crop",
    fuel: "Électrique",
    transmission: "Auto",
    seats: 5,
    rating: 4.9,
    reviews: 128,
    description: "L'expérience de conduite ultime avec une accélération fulgurante et un confort inégalé.",
    features: ["Autopilote", "Écran 17\"", "Toit Panoramique", "Système Audio Premium"]
  },
  {
    id: "2",
    name: "911 Carrera",
    brand: "Porsche",
    type: "Sportive",
    price: 45000,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000&auto=format&fit=crop",
    fuel: "Essence",
    transmission: "PDK",
    seats: 4,
    rating: 5.0,
    reviews: 85,
    description: "Une icône de performance et de design, parfaite pour les amateurs de sensations fortes.",
    features: ["Moteur Flat-6", "Echappement Sport", "Intérieur Cuir", "Chronographe"]
  },
  {
    id: "3",
    name: "Range Rover Sport",
    brand: "Land Rover",
    type: "SUV Premium",
    price: 28000,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1000&auto=format&fit=crop",
    fuel: "Hybride",
    transmission: "Auto",
    seats: 5,
    rating: 4.8,
    reviews: 210,
    description: "Allie luxe, capacité tout-terrain et présence imposante sur la route.",
    features: ["Suspension Pneumatique", "Terrain Response", "Toit Ouvrant", "Sièges Chauffants"]
  },
  {
    id: "4",
    name: "Classe S",
    brand: "Mercedes-Benz",
    type: "Luxe",
    price: 32000,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop",
    fuel: "Diesel",
    transmission: "Auto",
    seats: 5,
    rating: 4.9,
    reviews: 145,
    description: "Le summum du confort et de la technologie pour vos déplacements professionnels.",
    features: ["MBUX Hyperscreen", "Massage des Sièges", "Eclairage d'Ambiance", "Fermeture Soft-Close"]
  },
  {
    id: "5",
    name: "A8",
    brand: "Audi",
    type: "Berline",
    price: 24000,
    image: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?q=80&w=1000&auto=format&fit=crop",
    fuel: "Essence",
    transmission: "Auto",
    seats: 5,
    rating: 4.7,
    reviews: 98,
    description: "Une berline sophistiquée offrant une conduite fluide et un intérieur high-tech.",
    features: ["Virtual Cockpit", "Quattro", "Matrix LED", "Assistant de Conduite"]
  },
  {
    id: "6",
    name: "Model X",
    brand: "Tesla",
    type: "SUV Électrique",
    price: 30000,
    image: "https://images.unsplash.com/photo-1526726538690-5cbf95642cb0?q=80&w=1000&auto=format&fit=crop",
    fuel: "Électrique",
    transmission: "Auto",
    seats: 7,
    rating: 4.8,
    reviews: 156,
    description: "Portes papillon emblématiques et espace généreux pour toute la famille.",
    features: ["Portes Falcon", "7 Places", "Ludicrous Mode", "HEPA Filter"]
  }
];

export const TESTIMONIALS = [
  {
    name: "Sarah Martin",
    role: "Cheffe de projet",
    content: "Une expérience impeccable du début à la fin. Le Model S était dans un état parfait.",
    avatar: "https://i.pravatar.cc/150?u=sarah",
    rating: 5
  },
  {
    name: "Thomas Dubois",
    role: "Entrepreneur",
    content: "Service rapide et efficace. J'ai pu réserver ma Porsche en moins de 2 minutes.",
    avatar: "https://i.pravatar.cc/150?u=thomas",
    rating: 5
  },
  {
    name: "Léa Bernard",
    role: "Voyageuse",
    content: "Le Range Rover a rendu notre voyage inoubliable. Confort royal et espace immense.",
    avatar: "https://i.pravatar.cc/150?u=lea",
    rating: 4
  }
];

export const CONTACT_INFO = {
  brand: "lecorailbleu",
  tagline: "AGENCE DE LOCATION DE VOITURES",
  email: "contact@lecorailbleu.com",
  phones: ["+213 (0) 550 69 66 66", "+213 (0) 560 46 62 39"],
  address: "El Hamiz, Dar El Beida, Alger",
};

export const STATS = [
  { label: "Véhicules", value: "100+" },
  { label: "Clients Heureux", value: "15k+" },
  { label: "Points de retrait", value: "50+" },
  { label: "Support 24/7", value: "Oui" }
];
