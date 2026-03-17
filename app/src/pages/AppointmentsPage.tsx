import { useState } from 'react'
import { useApp } from '@/context/AppContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar } from '@/components/ui/calendar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { toast } from 'sonner'
import { 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle, 
  XCircle,
  Plus,
  Loader2,
  MapPin,
  User,
  Phone
} from 'lucide-react'

const TIME_SLOTS = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', 
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', 
  '4:00 PM', '4:30 PM'
]

const APPOINTMENT_PURPOSES = [
  'Loan Application Discussion',
  'Document Verification',
  'Loan Repayment Inquiry',
  'Financial Aid Counseling',
  'Application Status Inquiry',
  'Other'
]

export default function AppointmentsPage() {
  const { user, getStudentAppointments, bookAppointment, cancelAppointment } = useApp()
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedPurpose, setSelectedPurpose] = useState('')
  const [notes, setNotes] = useState('')
  const [isBooking, setIsBooking] = useState(false)
  const [showBookingDialog, setShowBookingDialog] = useState(false)
  const [showCancelDialog, setShowCancelDialog] = useState(false)
  const [appointmentToCancel, setAppointmentToCancel] = useState<string | null>(null)

  const myAppointments = user ? getStudentAppointments(user.studentId) : []

  const handleBookAppointment = async () => {
    if (!selectedDate || !selectedTime || !selectedPurpose) {
      toast.error('Please select date, time, and purpose')
      return
    }

    setIsBooking(true)

    try {
      await bookAppointment({
        studentId: user?.studentId || '',
        studentName: user?.fullName || '',
        email: user?.email || '',
        phone: user?.phone || '',
        date: selectedDate,
        timeSlot: selectedTime,
        purpose: selectedPurpose,
        notes: notes
      })

      toast.success('Appointment booked successfully!')
      setShowBookingDialog(false)
      setSelectedDate(undefined)
      setSelectedTime('')
      setSelectedPurpose('')
      setNotes('')
    } catch (error) {
      toast.error('Failed to book appointment')
    } finally {
      setIsBooking(false)
    }
  }

  const handleCancelClick = (appointmentId: string) => {
    setAppointmentToCancel(appointmentId)
    setShowCancelDialog(true)
  }

  const confirmCancel = () => {
    if (appointmentToCancel) {
      cancelAppointment(appointmentToCancel)
      toast.success('Appointment cancelled successfully')
      setShowCancelDialog(false)
      setAppointmentToCancel(null)
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const isDateDisabled = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const maxDate = new Date()
    maxDate.setMonth(maxDate.getMonth() + 2)
    return date < today || date > maxDate || date.getDay() === 0 || date.getDay() === 6
  }

  const scheduledAppointments = myAppointments.filter(a => a.status === 'scheduled')
  const pastAppointments = myAppointments.filter(a => a.status !== 'scheduled')

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Appointments</h1>
            <p className="text-muted-foreground">
              Schedule and manage your appointments with the loan office
            </p>
          </div>
          <Button onClick={() => setShowBookingDialog(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Book Appointment
          </Button>
        </div>

        {/* Upcoming Appointments */}
        {scheduledAppointments.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Upcoming Appointments</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scheduledAppointments.map((appointment) => (
                <Card key={appointment.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <CalendarIcon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold">{appointment.purpose}</div>
                          <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                            <CalendarIcon className="w-4 h-4" />
                            {formatDate(appointment.date)}
                          </div>
                          <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                            <Clock className="w-4 h-4" />
                            {appointment.timeSlot}
                          </div>
                          {appointment.notes && (
                            <div className="text-sm text-muted-foreground mt-2">
                              Note: {appointment.notes}
                            </div>
                          )}
                        </div>
                      </div>
                      <Badge variant="outline">Scheduled</Badge>
                    </div>
                    <div className="mt-4 pt-4 border-t flex justify-end">
                      <Button 
                        variant="destructive" 
                        size="sm"
                        onClick={() => handleCancelClick(appointment.id)}
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Appointment Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Appointment Information</CardTitle>
              <CardDescription>
                Important details about your appointment
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <div className="font-medium">Location</div>
                  <div className="text-sm text-muted-foreground">
                    Student Affairs Building, Room 105<br />
                    USTED Main Campus
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <div className="font-medium">What to Bring</div>
                  <div className="text-sm text-muted-foreground">
                    Student ID card, relevant documents, and any questions you may have
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <div className="font-medium">Need to Reschedule?</div>
                  <div className="text-sm text-muted-foreground">
                    Cancel your appointment and book a new one, or call us at +233 30 123 4567
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Past Appointments */}
          <Card>
            <CardHeader>
              <CardTitle>Past Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              {pastAppointments.length > 0 ? (
                <div className="space-y-3">
                  {pastAppointments.slice(0, 5).map((appointment) => (
                    <div key={appointment.id} className="p-3 bg-muted rounded-lg">
                      <div className="font-medium text-sm">{appointment.purpose}</div>
                      <div className="text-xs text-muted-foreground">
                        {formatDate(appointment.date)} at {appointment.timeSlot}
                      </div>
                      <Badge 
                        variant={appointment.status === 'completed' ? 'default' : 'secondary'}
                        className="mt-2 text-xs"
                      >
                        {appointment.status === 'completed' ? 'Completed' : 'Cancelled'}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-4">
                  No past appointments
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Booking Dialog */}
        <Dialog open={showBookingDialog} onOpenChange={setShowBookingDialog}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Book an Appointment</DialogTitle>
              <DialogDescription>
                Select a date and time for your appointment with the loan office
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6 py-4">
              {/* Calendar */}
              <div>
                <label className="text-sm font-medium mb-2 block">Select Date</label>
                <div className="flex justify-center">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={isDateDisabled}
                    className="rounded-md border"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2 text-center">
                  Available Monday to Friday, up to 2 months in advance
                </p>
              </div>

              {/* Time Slots */}
              {selectedDate && (
                <div>
                  <label className="text-sm font-medium mb-2 block">Select Time</label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {TIME_SLOTS.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-2 text-sm rounded-md border transition-colors ${
                          selectedTime === time
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'hover:bg-muted'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Purpose */}
              <div>
                <label className="text-sm font-medium mb-2 block">Purpose of Appointment</label>
                <Select value={selectedPurpose} onValueChange={setSelectedPurpose}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select purpose" />
                  </SelectTrigger>
                  <SelectContent>
                    {APPOINTMENT_PURPOSES.map((purpose) => (
                      <SelectItem key={purpose} value={purpose}>
                        {purpose}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Notes */}
              <div>
                <label className="text-sm font-medium mb-2 block">Additional Notes (Optional)</label>
                <Textarea
                  placeholder="Any specific topics you'd like to discuss..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowBookingDialog(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleBookAppointment} 
                disabled={isBooking || !selectedDate || !selectedTime || !selectedPurpose}
              >
                {isBooking ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Booking...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Confirm Booking
                  </>
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Cancel Confirmation Dialog */}
        <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Cancel Appointment</DialogTitle>
              <DialogDescription>
                Are you sure you want to cancel this appointment?
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCancelDialog(false)}>
                Keep Appointment
              </Button>
              <Button variant="destructive" onClick={confirmCancel}>
                <XCircle className="w-4 h-4 mr-2" />
                Cancel Appointment
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
