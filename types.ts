
export interface Hospital {
  id: string;
  name: string;
  address: string;
  rating: number;
  reviews: number;
  imageUrl: string;
  distance: string;
  departments: string[];
}

export interface Doctor {
  id: string;
  hospitalId: string;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  reviews: number;
  imageUrl: string;
  bio: string;
  consultationFee: number;
  availability: string[];
}

export interface User {
  id: string;
  name: string;
  phone: string;
  memberSince: number;
  bloodType: string;
  avatar?: string;
}

export interface Appointment {
  id: string;
  userId: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  hospitalName: string;
  hospitalId: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  tokenNumber: number;
  type: 'in-person' | 'video';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'urgent' | 'warning' | 'success' | 'info';
  isRead: boolean;
}
