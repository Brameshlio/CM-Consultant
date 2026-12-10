// CM Consultant - TypeScript Type Definitions

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  business_name: string;
  role: 'CLIENT' | 'ADMIN';
  created_at: string;
}

export interface Service {
  id: number;
  name: string;
  short_description: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type EnquiryStatus = 'NEW' | 'CONTACTED' | 'SCHEDULED' | 'COMPLETED' | 'CLOSED';
export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export interface Enquiry {
  id: number;
  user_id: number;
  service_id: number;
  name: string;
  email: string;
  phone: string;
  business_name: string;
  message: string;
  preferred_date: string | null;
  preferred_time: string | null;
  status: EnquiryStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
  service_name?: string;
  client_name?: string;
}

export interface Appointment {
  id: number;
  user_id: number;
  service_id: number;
  appointment_date: string;
  appointment_time: string;
  status: AppointmentStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
  service_name?: string;
  client_name?: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface DashboardData {
  total_clients: number;
  total_enquiries: number;
  pending_enquiries: number;
  upcoming_appointments: number;
  recent_enquiries: Enquiry[];
  upcoming_appointments_list: Appointment[];
}

export interface AnalyticsData {
  enquiries_by_month: { month: string; count: number }[];
  appointments_by_month: { month: string; count: number }[];
  popular_services: { name: string; count: number }[];
  enquiry_statuses: { status: string; count: number }[];
  clients_by_month: { month: string; count: number }[];
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface ClientDetail {
  client: User;
  enquiries: Enquiry[];
  appointments: Appointment[];
}
