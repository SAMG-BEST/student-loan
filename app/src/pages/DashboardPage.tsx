import { Link } from 'react-router-dom'
import { useApp } from '@/context/AppContext'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  FileText, 
  Search, 
  Calendar, 
  Bell, 
  TrendingUp, 
  Clock,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Loader2,
  GraduationCap,
  User,
  School,
  BookOpen
} from 'lucide-react'
import { STATUS_LABELS, STATUS_COLORS } from '@/types'

export default function DashboardPage() {
  const { user, getStudentApplications, getStudentAppointments, notifications, unreadCount } = useApp()
  
  const myApplications = user ? getStudentApplications(user.studentId) : []
  const myAppointments = user ? getStudentAppointments(user.studentId) : []
  const myNotifications = notifications.filter(n => n.userId === user?.studentId).slice(0, 5)

  const pendingApplications = myApplications.filter(a => a.status === 'pending' || a.status === 'under_review')
  const approvedApplications = myApplications.filter(a => a.status === 'approved')
  const totalAmountApproved = approvedApplications.reduce((sum, a) => sum + a.amountRequested, 0)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'rejected':
        return <AlertCircle className="w-4 h-4 text-red-500" />
      case 'under_review':
        return <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
      default:
        return <Clock className="w-4 h-4 text-yellow-500" />
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16">
              <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                {user?.fullName?.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold">Welcome, {user?.fullName?.split(' ')[0]}!</h1>
              <p className="text-muted-foreground">Student ID: {user?.studentId}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link to="/apply">
              <Button className="gap-2">
                <FileText className="w-4 h-4" />
                Apply for Loan
              </Button>
            </Link>
            <Link to="/track">
              <Button variant="outline" className="gap-2">
                <Search className="w-4 h-4" />
                Track Application
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">Total Applications</div>
                  <div className="text-3xl font-bold">{myApplications.length}</div>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">Pending</div>
                  <div className="text-3xl font-bold">{pendingApplications.length}</div>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">Approved</div>
                  <div className="text-3xl font-bold">{approvedApplications.length}</div>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">Total Approved</div>
                  <div className="text-3xl font-bold">GHS {totalAmountApproved.toLocaleString()}</div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Applications */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Recent Applications</CardTitle>
                  <CardDescription>Your loan application history</CardDescription>
                </div>
                <Link to="/track">
                  <Button variant="ghost" size="sm" className="gap-1">
                    View All
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                {myApplications.length > 0 ? (
                  <div className="space-y-4">
                    {myApplications.slice(0, 3).map((application) => (
                      <div 
                        key={application.id} 
                        className="flex items-center justify-between p-4 bg-muted rounded-lg"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            application.status === 'approved' ? 'bg-green-100' :
                            application.status === 'rejected' ? 'bg-red-100' :
                            application.status === 'under_review' ? 'bg-blue-100' :
                            'bg-yellow-100'
                          }`}>
                            {getStatusIcon(application.status)}
                          </div>
                          <div>
                            <div className="font-medium">{application.applicationId}</div>
                            <div className="text-sm text-muted-foreground">
                              {formatDate(application.submittedAt)}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">GHS {application.amountRequested.toLocaleString()}</div>
                          <Badge className={STATUS_COLORS[application.status]}>
                            {STATUS_LABELS[application.status]}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">No applications yet</p>
                    <Link to="/apply">
                      <Button>Apply for Loan</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Upcoming Appointments */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Upcoming Appointments</CardTitle>
                  <CardDescription>Your scheduled meetings with the loan office</CardDescription>
                </div>
                <Link to="/appointments">
                  <Button variant="ghost" size="sm" className="gap-1">
                    View All
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                {myAppointments.filter(a => a.status === 'scheduled').length > 0 ? (
                  <div className="space-y-4">
                    {myAppointments
                      .filter(a => a.status === 'scheduled')
                      .slice(0, 2)
                      .map((appointment) => (
                        <div 
                          key={appointment.id} 
                          className="flex items-center justify-between p-4 bg-muted rounded-lg"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                              <Calendar className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <div className="font-medium">{appointment.purpose}</div>
                              <div className="text-sm text-muted-foreground">
                                {formatDate(appointment.date)} at {appointment.timeSlot}
                              </div>
                            </div>
                          </div>
                          <Badge variant="outline">Scheduled</Badge>
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">No upcoming appointments</p>
                    <Link to="/appointments">
                      <Button variant="outline">Book Appointment</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Profile Card */}
            <Card>
              <CardHeader>
                <CardTitle>My Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Full Name</div>
                    <div className="font-medium">{user?.fullName}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Student ID</div>
                    <div className="font-medium">{user?.studentId}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <School className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">School</div>
                    <div className="font-medium">{user?.school}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Program</div>
                    <div className="font-medium">{user?.program}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Notifications</CardTitle>
                  <CardDescription>Recent updates</CardDescription>
                </div>
                {unreadCount > 0 && (
                  <Badge variant="destructive">{unreadCount} new</Badge>
                )}
              </CardHeader>
              <CardContent>
                {myNotifications.length > 0 ? (
                  <div className="space-y-3">
                    {myNotifications.map((notification) => (
                      <div 
                        key={notification.id} 
                        className={`p-3 rounded-lg ${notification.read ? 'bg-muted' : 'bg-primary/5'}`}
                      >
                        <div className="flex items-start gap-2">
                          <Bell className={`w-4 h-4 mt-0.5 ${notification.read ? 'text-muted-foreground' : 'text-primary'}`} />
                          <div>
                            <div className={`text-sm font-medium ${notification.read ? '' : 'text-primary'}`}>
                              {notification.title}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {formatDate(notification.createdAt)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-4">No notifications</p>
                )}
                <Link to="/notifications">
                  <Button variant="ghost" size="sm" className="w-full mt-4">
                    View All Notifications
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link to="/guidelines">
                  <Button variant="ghost" className="w-full justify-start gap-2">
                    <BookOpen className="w-4 h-4" />
                    Loan Guidelines
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="ghost" className="w-full justify-start gap-2">
                    <Bell className="w-4 h-4" />
                    Contact Support
                  </Button>
                </Link>
                <Link to="/schools">
                  <Button variant="ghost" className="w-full justify-start gap-2">
                    <School className="w-4 h-4" />
                    Schools & Programs
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
