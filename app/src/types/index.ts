// USTED Student Loan Portal - Types

export interface User {
  id: string
  studentId: string
  email: string
  fullName: string
  role: 'student' | 'admin' | 'loan_officer'
  school?: string
  program?: string
  level?: string
  phone?: string
}

export interface LoanApplication {
  id: string
  applicationId: string
  studentId: string
  studentName: string
  email: string
  phone: string
  school: string
  program: string
  level: string
  amountRequested: number
  reason: string
  documents: Document[]
  status: 'pending' | 'under_review' | 'approved' | 'rejected' | 'additional_info_required'
  submittedAt: Date
  updatedAt: Date
  reviewedBy?: string
  reviewNotes?: string
  rejectionReason?: string
}

export interface Document {
  id: string
  name: string
  type: string
  url: string
  uploadedAt: Date
}

export interface Appointment {
  id: string
  studentId: string
  studentName: string
  email: string
  phone: string
  date: Date
  timeSlot: string
  purpose: string
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show'
  notes?: string
  createdAt: Date
}

export interface TimeSlot {
  id: string
  time: string
  available: boolean
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  createdAt: Date
  link?: string
}

export interface School {
  id: string
  name: string
  description: string
  programs: Program[]
}

export interface Program {
  id: string
  name: string
  duration: string
}

export interface LoginCredentials {
  studentId: string
  password: string
}

export interface RegisterData {
  studentId: string
  fullName: string
  email: string
  phone: string
  password: string
  school: string
  program: string
  level: string
}

export type ApplicationStatus = 
  | 'pending' 
  | 'under_review' 
  | 'approved' 
  | 'rejected' 
  | 'additional_info_required'

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  pending: 'Pending Review',
  under_review: 'Under Review',
  approved: 'Approved',
  rejected: 'Rejected',
  additional_info_required: 'Additional Info Required'
}

export const STATUS_COLORS: Record<ApplicationStatus, string> = {
  pending: 'bg-yellow-500',
  under_review: 'bg-blue-500',
  approved: 'bg-green-500',
  rejected: 'bg-red-500',
  additional_info_required: 'bg-orange-500'
}
