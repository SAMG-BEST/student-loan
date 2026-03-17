import React, { createContext, useContext, useState, useCallback } from 'react'
import type { 
  User, 
  LoanApplication, 
  Appointment, 
  Notification, 
  School,
  LoginCredentials,
  RegisterData,
  ApplicationStatus
} from '@/types'

interface AppContextType {
  // Auth
  user: User | null
  isAuthenticated: boolean
  login: (credentials: LoginCredentials) => Promise<boolean>
  register: (data: RegisterData) => Promise<boolean>
  logout: () => void
  
  // Applications
  applications: LoanApplication[]
  submitApplication: (application: Omit<LoanApplication, 'id' | 'applicationId' | 'submittedAt' | 'updatedAt' | 'status'>) => Promise<string>
  updateApplicationStatus: (id: string, status: ApplicationStatus, notes?: string) => void
  getApplicationById: (id: string) => LoanApplication | undefined
  getStudentApplications: (studentId: string) => LoanApplication[]
  
  // Appointments
  appointments: Appointment[]
  bookAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => Promise<string>
  cancelAppointment: (id: string) => void
  getStudentAppointments: (studentId: string) => Appointment[]
  
  // Notifications
  notifications: Notification[]
  markNotificationAsRead: (id: string) => void
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void
  unreadCount: number
  
  // Schools
  schools: School[]
}

const AppContext = createContext<AppContextType | undefined>(undefined)

// Mock Data
const MOCK_SCHOOLS: School[] = [
  {
    id: 'scit',
    name: 'School of Computing & Information Technology',
    description: 'Leading education in technology and computing fields',
    programs: [
      { id: 'cs', name: 'Computer Science', duration: '4 years' },
      { id: 'se', name: 'Software Engineering', duration: '4 years' },
      { id: 'ds', name: 'Data Science', duration: '4 years' },
      { id: 'it', name: 'Information Technology', duration: '4 years' },
    ]
  },
  {
    id: 'sbe',
    name: 'School of Business & Entrepreneurship',
    description: 'Developing future business leaders and entrepreneurs',
    programs: [
      { id: 'ba', name: 'Business Administration', duration: '4 years' },
      { id: 'acc', name: 'Accounting', duration: '4 years' },
      { id: 'mkt', name: 'Marketing', duration: '4 years' },
      { id: 'ent', name: 'Entrepreneurship', duration: '4 years' },
    ]
  },
  {
    id: 'soe',
    name: 'School of Engineering',
    description: 'Excellence in engineering education and research',
    programs: [
      { id: 'ee', name: 'Electrical Engineering', duration: '4 years' },
      { id: 'me', name: 'Mechanical Engineering', duration: '4 years' },
      { id: 'ce', name: 'Civil Engineering', duration: '4 years' },
      { id: 'che', name: 'Chemical Engineering', duration: '4 years' },
    ]
  },
  {
    id: 'sahs',
    name: 'School of Applied Health Sciences',
    description: 'Training healthcare professionals for the nation',
    programs: [
      { id: 'nur', name: 'Nursing', duration: '4 years' },
      { id: 'pharm', name: 'Pharmacy', duration: '5 years' },
      { id: 'mlt', name: 'Medical Laboratory Technology', duration: '4 years' },
    ]
  },
  {
    id: 'soa',
    name: 'School of Agriculture',
    description: 'Advancing agricultural education and research',
    programs: [
      { id: 'agr', name: 'Agricultural Science', duration: '4 years' },
      { id: 'ae', name: 'Agricultural Engineering', duration: '4 years' },
      { id: 'fst', name: 'Food Science & Technology', duration: '4 years' },
    ]
  }
]

const MOCK_USERS: User[] = [
  {
    id: '1',
    studentId: 'UST2025001',
    email: 'student@usted.edu.gh',
    fullName: 'Kwame Asante',
    role: 'student',
    school: 'School of Computing & Information Technology',
    program: 'Computer Science',
    level: '300',
    phone: '+233 24 123 4567'
  },
  {
    id: '2',
    studentId: 'ADMIN001',
    email: 'admin@usted.edu.gh',
    fullName: 'Dr. Abena Mensah',
    role: 'admin'
  },
  {
    id: '3',
    studentId: 'OFFICER001',
    email: 'loans@usted.edu.gh',
    fullName: 'Mr. Emmanuel Owusu',
    role: 'loan_officer'
  }
]

const MOCK_APPLICATIONS: LoanApplication[] = [
  {
    id: '1',
    applicationId: 'LOAN-2025-001',
    studentId: 'UST2025001',
    studentName: 'Kwame Asante',
    email: 'student@usted.edu.gh',
    phone: '+233 24 123 4567',
    school: 'School of Computing & Information Technology',
    program: 'Computer Science',
    level: '300',
    amountRequested: 5000,
    reason: 'Tuition fees for the academic year 2024/2025',
    documents: [
      { id: '1', name: 'Student_ID.pdf', type: 'application/pdf', url: '#', uploadedAt: new Date('2025-01-15') },
      { id: '2', name: 'Fee_Statement.pdf', type: 'application/pdf', url: '#', uploadedAt: new Date('2025-01-15') }
    ],
    status: 'approved',
    submittedAt: new Date('2025-01-15'),
    updatedAt: new Date('2025-01-20'),
    reviewedBy: 'Mr. Emmanuel Owusu',
    reviewNotes: 'Application approved. Student has good academic standing.'
  },
  {
    id: '2',
    applicationId: 'LOAN-2025-002',
    studentId: 'UST2025002',
    studentName: 'Ama Serwaa',
    email: 'ama.serwaa@usted.edu.gh',
    phone: '+233 24 987 6543',
    school: 'School of Business & Entrepreneurship',
    program: 'Accounting',
    level: '200',
    amountRequested: 3500,
    reason: 'Need financial assistance for tuition and accommodation',
    documents: [
      { id: '3', name: 'ID_Card.pdf', type: 'application/pdf', url: '#', uploadedAt: new Date('2025-01-18') }
    ],
    status: 'under_review',
    submittedAt: new Date('2025-01-18'),
    updatedAt: new Date('2025-01-18')
  },
  {
    id: '3',
    applicationId: 'LOAN-2025-003',
    studentId: 'UST2025003',
    studentName: 'Yaw Boateng',
    email: 'yaw.boateng@usted.edu.gh',
    phone: '+233 20 456 7890',
    school: 'School of Engineering',
    program: 'Electrical Engineering',
    level: '400',
    amountRequested: 7000,
    reason: 'Final year project and tuition fees',
    documents: [],
    status: 'pending',
    submittedAt: new Date('2025-01-20'),
    updatedAt: new Date('2025-01-20')
  }
]

const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    studentId: 'UST2025001',
    studentName: 'Kwame Asante',
    email: 'student@usted.edu.gh',
    phone: '+233 24 123 4567',
    date: new Date('2025-01-25'),
    timeSlot: '10:00 AM',
    purpose: 'Discuss loan repayment options',
    status: 'scheduled',
    createdAt: new Date('2025-01-20')
  }
]

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    userId: 'UST2025001',
    title: 'Loan Application Approved',
    message: 'Your loan application LOAN-2025-001 has been approved.',
    type: 'success',
    read: false,
    createdAt: new Date('2025-01-20'),
    link: '/track'
  },
  {
    id: '2',
    userId: 'UST2025001',
    title: 'Document Required',
    message: 'Please upload your fee statement to complete your application.',
    type: 'warning',
    read: true,
    createdAt: new Date('2025-01-18'),
    link: '/apply'
  }
]

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [applications, setApplications] = useState<LoanApplication[]>(MOCK_APPLICATIONS)
  const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS)
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS)
  const schools = MOCK_SCHOOLS

  const isAuthenticated = !!user

  const login = useCallback(async (credentials: LoginCredentials): Promise<boolean> => {
    // Mock login - in production, this would call an API
    const foundUser = MOCK_USERS.find(u => u.studentId === credentials.studentId)
    if (foundUser) {
      setUser(foundUser)
      return true
    }
    return false
  }, [])

  const register = useCallback(async (data: RegisterData): Promise<boolean> => {
    // Mock registration
    const newUser: User = {
      id: Date.now().toString(),
      studentId: data.studentId,
      email: data.email,
      fullName: data.fullName,
      role: 'student',
      school: data.school,
      program: data.program,
      level: data.level,
      phone: data.phone
    }
    setUser(newUser)
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const submitApplication = useCallback(async (
    applicationData: Omit<LoanApplication, 'id' | 'applicationId' | 'submittedAt' | 'updatedAt' | 'status'>
  ): Promise<string> => {
    const newApplication: LoanApplication = {
      ...applicationData,
      id: Date.now().toString(),
      applicationId: `LOAN-2025-${String(applications.length + 1).padStart(3, '0')}`,
      status: 'pending',
      submittedAt: new Date(),
      updatedAt: new Date()
    }
    setApplications(prev => [newApplication, ...prev])
    
    // Add notification
    const notification: Notification = {
      id: Date.now().toString(),
      userId: applicationData.studentId,
      title: 'Application Submitted',
      message: `Your loan application ${newApplication.applicationId} has been submitted successfully.`,
      type: 'success',
      read: false,
      link: '/track',
      createdAt: new Date()
    }
    setNotifications(prev => [notification, ...prev])
    
    return newApplication.applicationId
  }, [applications.length])

  const updateApplicationStatus = useCallback((id: string, status: ApplicationStatus, notes?: string) => {
    setApplications(prev => prev.map(app => {
      if (app.id === id) {
        return {
          ...app,
          status,
          reviewNotes: notes || app.reviewNotes,
          updatedAt: new Date(),
          reviewedBy: user?.fullName
        }
      }
      return app
    }))
    
    // Add notification for the student
    const application = applications.find(a => a.id === id)
    if (application) {
      const notification: Notification = {
        id: Date.now().toString(),
        userId: application.studentId,
        title: `Application ${status.replace('_', ' ').toUpperCase()}`,
        message: `Your loan application ${application.applicationId} status has been updated to ${status.replace('_', ' ')}.`,
        type: status === 'approved' ? 'success' : status === 'rejected' ? 'error' : 'info',
        read: false,
        link: '/track',
        createdAt: new Date()
      }
      setNotifications(prev => [notification, ...prev])
    }
  }, [applications, user?.fullName])

  const getApplicationById = useCallback((id: string) => {
    return applications.find(a => a.applicationId === id || a.id === id)
  }, [applications])

  const getStudentApplications = useCallback((studentId: string) => {
    return applications.filter(a => a.studentId === studentId)
  }, [applications])

  const bookAppointment = useCallback(async (
    appointmentData: Omit<Appointment, 'id' | 'createdAt' | 'status'>
  ): Promise<string> => {
    const newAppointment: Appointment = {
      ...appointmentData,
      id: Date.now().toString(),
      status: 'scheduled',
      createdAt: new Date()
    }
    setAppointments(prev => [...prev, newAppointment])
    
    // Add notification
    const notification: Notification = {
      id: Date.now().toString(),
      userId: appointmentData.studentId,
      title: 'Appointment Scheduled',
      message: `Your appointment has been scheduled for ${appointmentData.date.toDateString()} at ${appointmentData.timeSlot}.`,
      type: 'success',
      read: false,
      createdAt: new Date(),
      link: '/appointments'
    }
    setNotifications(prev => [notification, ...prev])
    
    return newAppointment.id
  }, [])

  const cancelAppointment = useCallback((id: string) => {
    setAppointments(prev => prev.map(app => 
      app.id === id ? { ...app, status: 'cancelled' as const } : app
    ))
  }, [])

  const getStudentAppointments = useCallback((studentId: string) => {
    return appointments.filter(a => a.studentId === studentId)
  }, [appointments])

  const markNotificationAsRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }, [])

  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      createdAt: new Date()
    }
    setNotifications(prev => [newNotification, ...prev])
  }, [])

  const unreadCount = notifications.filter(n => !n.read && n.userId === user?.studentId).length

  const value: AppContextType = {
    user,
    isAuthenticated,
    login,
    register,
    logout,
    applications,
    submitApplication,
    updateApplicationStatus,
    getApplicationById,
    getStudentApplications,
    appointments,
    bookAppointment,
    cancelAppointment,
    getStudentAppointments,
    notifications,
    markNotificationAsRead,
    addNotification,
    unreadCount,
    schools
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
