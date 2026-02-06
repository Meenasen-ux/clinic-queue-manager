
import { User, Appointment, Doctor, Hospital } from './types';
import { DOCTORS, HOSPITALS } from './constants';

const DELAY = 600; // Simulated network latency

export class ApiService {
  private static getStoredAppts(): Appointment[] {
    return JSON.parse(localStorage.getItem('clinic_appts') || '[]');
  }

  // Simulated "GET /hospitals"
  static async getHospitals(): Promise<Hospital[]> {
    await new Promise(r => setTimeout(r, DELAY));
    return HOSPITALS;
  }

  // Simulated "GET /doctors?hospitalId=...&dept=..."
  static async getDoctors(hospitalId?: string, dept?: string): Promise<Doctor[]> {
    await new Promise(r => setTimeout(r, DELAY));
    let docs = DOCTORS;
    if (hospitalId) docs = docs.filter(d => d.hospitalId === hospitalId);
    if (dept) docs = docs.filter(d => d.specialty === dept);
    return docs;
  }

  // Simulated "GET /doctor/:id"
  static async getDoctorById(id: string): Promise<Doctor | null> {
    await new Promise(r => setTimeout(r, DELAY / 2));
    return DOCTORS.find(d => d.id === id) || null;
  }

  // Simulated "POST /appointments"
  static async createAppointment(data: Partial<Appointment>): Promise<Appointment> {
    await new Promise(r => setTimeout(r, 1000)); // Longer for "processing"
    
    const appts = this.getStoredAppts();
    const newAppt: Appointment = {
      id: `APT-${Math.random().toString(36).substr(2, 9)}`.toUpperCase(),
      userId: data.userId || 'guest',
      doctorId: data.doctorId!,
      doctorName: data.doctorName!,
      doctorSpecialty: data.doctorSpecialty!,
      hospitalName: data.hospitalName!,
      hospitalId: data.hospitalId!,
      date: data.date || 'Today',
      time: data.time!,
      status: 'upcoming',
      tokenNumber: Math.floor(Math.random() * 50) + 10,
      type: data.type || 'in-person'
    };

    appts.push(newAppt);
    localStorage.setItem('clinic_appts', JSON.stringify(appts));
    return newAppt;
  }

  // Simulated "GET /appointments/user/:userId"
  static async getUserAppointments(userId: string): Promise<Appointment[]> {
    await new Promise(r => setTimeout(r, DELAY));
    return this.getStoredAppts().filter(a => a.userId === userId);
  }

  // Simulated "PATCH /appointments/:id/cancel"
  static async cancelAppointment(id: string): Promise<boolean> {
    await new Promise(r => setTimeout(r, DELAY));
    const appts = this.getStoredAppts();
    const idx = appts.findIndex(a => a.id === id);
    if (idx >= 0) {
      appts[idx].status = 'cancelled';
      localStorage.setItem('clinic_appts', JSON.stringify(appts));
      return true;
    }
    return false;
  }
}
