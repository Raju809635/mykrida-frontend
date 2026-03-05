export interface User {
  id: string;
  email: string;
  role: 'athlete' | 'coach' | 'academy' | 'fan' | 'admin';
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export interface AthleteProfile {
  userId: string;
  fullName: string;
  profilePhoto?: string;
  sports: string[];
  bio: string;
  achievements: Achievement[];
  certificates: { id: string; name: string; url: string }[];
  stats: { matches: number; wins: number; medals: number };
  followers: number;
}

export interface CompetitionEvent {
  id: string;
  title: string;
  level: 'school' | 'college' | 'district' | 'national';
  sport: string;
  date: string;
  location: string;
}

export interface Product {
  id: string;
  name: string;
  sport: string;
  price: number;
  stock: number;
  brand: string;
  description: string;
}
