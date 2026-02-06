
import { Hospital, Doctor, Appointment, Notification } from './types';

export const HOSPITALS: Hospital[] = [
  {
    id: 'h1',
    name: 'City Central Medical',
    address: '452 Health Blvd, Downtown',
    rating: 4.8,
    reviews: 1240,
    imageUrl: 'https://images.unsplash.com/photo-1586773860418-d3b9a8ec81a2?auto=format&fit=crop&q=80&w=400',
    distance: '1.2 km',
    departments: ['Cardiology', 'Pediatrics', 'Dermatology', 'Orthopedics', 'General Medicine', 'Ophthalmology', 'Gastroenterology']
  },
  {
    id: 'h2',
    name: 'Unity Wellness Hub',
    address: '88 Oak St, North Park',
    rating: 4.6,
    reviews: 890,
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400',
    distance: '3.5 km',
    departments: ['General Medicine', 'Ophthalmology', 'Gastroenterology', 'Pediatrics', 'Cardiology']
  }
];

export const DOCTORS: Doctor[] = [
  // PEDIATRICS
  {
    id: 'd2',
    hospitalId: 'h1',
    name: 'Dr. James Wilson',
    specialty: 'Pediatrics',
    experience: 10,
    rating: 4.8,
    reviews: 85,
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300',
    bio: 'Compassionate pediatrician focused on childhood development.',
    consultationFee: 120,
    availability: ['09:00 AM', '01:00 PM']
  },
  {
    id: 'd10',
    hospitalId: 'h2',
    name: 'Dr. Maya Patel',
    specialty: 'Pediatrics',
    experience: 7,
    rating: 4.9,
    reviews: 64,
    imageUrl: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300',
    bio: 'Specialist in newborn care and adolescent wellness.',
    consultationFee: 110,
    availability: ['11:00 AM', '03:30 PM']
  },
  {
    id: 'd11',
    hospitalId: 'h1',
    name: 'Dr. Samuel Lee',
    specialty: 'Pediatrics',
    experience: 12,
    rating: 4.6,
    reviews: 142,
    imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300',
    bio: 'Expert in pediatric allergies and respiratory health.',
    consultationFee: 130,
    availability: ['10:00 AM', '02:00 PM']
  },
  // CARDIOLOGY
  {
    id: 'd1',
    hospitalId: 'h1',
    name: 'Dr. Sarah Miller',
    specialty: 'Cardiology',
    experience: 15,
    rating: 4.9,
    reviews: 120,
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
    bio: 'Specialist in preventive heart care and diagnostic imaging.',
    consultationFee: 150,
    availability: ['10:00 AM', '11:30 AM', '02:00 PM']
  },
  {
    id: 'd8',
    hospitalId: 'h1',
    name: 'Dr. Robert Taylor',
    specialty: 'Cardiology',
    experience: 18,
    rating: 5.0,
    reviews: 320,
    imageUrl: 'https://images.unsplash.com/photo-1531330821446-2a5d2a09a47a?auto=format&fit=crop&q=80&w=300',
    bio: 'Renowned cardiologist specializing in non-invasive surgery.',
    consultationFee: 180,
    availability: ['09:00 AM', '02:00 PM']
  },
  {
    id: 'd12',
    hospitalId: 'h2',
    name: 'Dr. Linda Zhang',
    specialty: 'Cardiology',
    experience: 22,
    rating: 4.9,
    reviews: 215,
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=300',
    bio: 'Advanced specialist in cardiac rhythmic disorders.',
    consultationFee: 200,
    availability: ['08:00 AM', '04:00 PM']
  },
  // DERMATOLOGY
  {
    id: 'd3',
    hospitalId: 'h1',
    name: 'Dr. Elena Rodriguez',
    specialty: 'Dermatology',
    experience: 8,
    rating: 4.7,
    reviews: 210,
    imageUrl: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=300',
    bio: 'Expert in clinical dermatology and advanced skin treatments.',
    consultationFee: 110,
    availability: ['10:00 AM', '03:00 PM', '04:30 PM']
  },
  {
    id: 'd13',
    hospitalId: 'h1',
    name: 'Dr. Chloe Simonds',
    specialty: 'Dermatology',
    experience: 11,
    rating: 4.8,
    reviews: 89,
    imageUrl: 'https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&q=80&w=300',
    bio: 'Specialist in cosmetic dermatology and skin cancer screening.',
    consultationFee: 125,
    availability: ['09:30 AM', '01:30 PM']
  },
  // ORTHOPEDICS
  {
    id: 'd4',
    hospitalId: 'h1',
    name: 'Dr. Michael Chen',
    specialty: 'Orthopedics',
    experience: 12,
    rating: 4.9,
    reviews: 156,
    imageUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300',
    bio: 'Specializing in sports medicine and joint replacement surgery.',
    consultationFee: 160,
    availability: ['08:30 AM', '11:00 AM']
  },
  {
    id: 'd14',
    hospitalId: 'h1',
    name: 'Dr. Marcus Thorne',
    specialty: 'Orthopedics',
    experience: 16,
    rating: 4.7,
    reviews: 210,
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300',
    bio: 'Trauma specialist and spinal health expert.',
    consultationFee: 170,
    availability: ['11:00 AM', '04:00 PM']
  },
  // GENERAL MEDICINE
  {
    id: 'd5',
    hospitalId: 'h2',
    name: 'Dr. Aisha Khan',
    specialty: 'General Medicine',
    experience: 20,
    rating: 4.9,
    reviews: 430,
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
    bio: 'Vast experience in primary care and chronic disease management.',
    consultationFee: 90,
    availability: ['09:00 AM', '10:30 AM', '02:00 PM']
  },
  {
    id: 'd15',
    hospitalId: 'h1',
    name: 'Dr. Gregory House',
    specialty: 'General Medicine',
    experience: 25,
    rating: 4.4,
    reviews: 512,
    imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300',
    bio: 'Expert in complex diagnostic cases and internal medicine.',
    consultationFee: 100,
    availability: ['02:00 PM', '04:00 PM']
  },
  // OPHTHALMOLOGY
  {
    id: 'd6',
    hospitalId: 'h2',
    name: 'Dr. David Park',
    specialty: 'Ophthalmology',
    experience: 14,
    rating: 4.8,
    reviews: 98,
    imageUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300',
    bio: 'Vision specialist focused on laser surgery and cataract care.',
    consultationFee: 140,
    availability: ['01:00 PM', '02:30 PM', '04:00 PM']
  },
  // GASTROENTEROLOGY
  {
    id: 'd7',
    hospitalId: 'h2',
    name: 'Dr. Lisa Wong',
    specialty: 'Gastroenterology',
    experience: 11,
    rating: 4.7,
    reviews: 112,
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=300',
    bio: 'Expert in digestive health and endoscopic procedures.',
    consultationFee: 130,
    availability: ['10:00 AM', '11:30 AM']
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    title: 'Your turn is in 5 minutes',
    message: 'Please head to the reception desk at Clinic Central.',
    time: 'Just now',
    type: 'urgent',
    isRead: false
  }
];

// Fix: Added missing userId, hospitalId, and type properties to the past appointment to satisfy the Appointment interface requirement.
export const PAST_APPOINTMENTS: Appointment[] = [
  {
    id: 'pa1',
    userId: 'user_01',
    doctorId: 'd1',
    doctorName: 'Dr. Sarah Miller',
    doctorSpecialty: 'Cardiology',
    hospitalName: 'City Central Medical',
    hospitalId: 'h1',
    date: 'Oct 12, 2023',
    time: '2:30 PM',
    status: 'completed',
    tokenNumber: 28,
    type: 'in-person'
  }
];
