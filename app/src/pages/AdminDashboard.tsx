import { useState } from 'react'
import { useApp } from '@/context/AppContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { 
  FileText, 
  Users, 
  TrendingUp, 
  Clock,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  Eye,
  Loader2,
  Calendar,
  DollarSign
} from 'lucide-react'
import { STATUS_LABELS, STATUS_COLORS, type ApplicationStatus } from '@/types'

export default function AdminDashboard() {
  const { user, applications, appointments, updateApplicationStatus } = useApp()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedApplication, setSelectedApplication] = useState<string | null>(null)
  const [showDetailsDialog, setShowDetailsDialog] = useState(false)
  const [showActionDialog, setShowActionDialog] = useState(false)
  const [actionType, setActionType] = useState<'approve' | 'reject' | 'request_info'>('approve')
  const [reviewNotes, setReviewNotes] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const filteredApplications = applications.filter(app => {
    const matchesSearch = 
      app.applicationId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.studentId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const pendingApplications = applications.filter(a => a.status === 'pending')
  const approvedApplications = applications.filter(a => a.status === 'approved')
  const totalAmountApproved = approvedApplications.reduce((sum, a) => sum + a.amountRequested, 0)
  const totalAmountPending = pendingApplications.reduce((sum, a) => sum + a.amountRequested, 0)

  const handleViewDetails = (applicationId: string) => {
    setSelectedApplication(applicationId)
    setShowDetailsDialog(true)
  }

  const handleAction = (applicationId: string, action: 'approve' | 'reject' | 'request_info') => {
    setSelectedApplication(applicationId)
    setActionType(action)
    setReviewNotes('')
    setShowActionDialog(true)
  }

  const confirmAction = async () => {
    if (!selectedApplication) return

    setIsProcessing(true)

    const statusMap: Record<string, ApplicationStatus> = {
      'approve': 'approved',
      'reject': 'rejected',
      'request_info': 'additional_info_required'
    }

    try {
      updateApplicationStatus(selectedApplication, statusMap[actionType], reviewNotes)
      toast.success(`Application ${actionType === 'approve' ? 'approved' : actionType === 'reject' ? 'rejected' : 'update requested'} successfully`)
      setShowActionDialog(false)
      setShowDetailsDialog(false)
    } catch (error) {
      toast.error('Failed to process action')
    } finally {
      setIsProcessing(false)
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const selectedApp = applications.find(a => a.id === selectedApplication)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Loan Office Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back, {user?.fullName}
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Calendar className="w-4 h-4" />
              View Appointments
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">Total Applications</div>
                  <div className="text-3xl font-bold">{applications.length}</div>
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
                  <div className="text-sm text-muted-foreground">Pending Review</div>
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
                  <div className="text-sm text-muted-foreground">Total Disbursed</div>
                  <div className="text-3xl font-bold">GHS {totalAmountApproved.toLocaleString()}</div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="applications" className="space-y-6">
          <TabsList>
            <TabsTrigger value="applications" className="gap-2">
              <FileText className="w-4 h-4" />
              Applications
            </TabsTrigger>
            <TabsTrigger value="appointments" className="gap-2">
              <Calendar className="w-4 h-4" />
              Appointments
            </TabsTrigger>
            <TabsTrigger value="reports" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Reports
            </TabsTrigger>
          </TabsList>

          <TabsContent value="applications">
            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <CardTitle>Loan Applications</CardTitle>
                    <CardDescription>Manage and review student loan applications</CardDescription>
                  </div>
                  <div className="flex gap-3">
                    <div className="relative">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Search applications..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 w-64"
                      />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-40">
                        <Filter className="w-4 h-4 mr-2" />
                        <SelectValue placeholder="Filter by status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="under_review">Under Review</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                        <SelectItem value="additional_info_required">Info Required</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium">Application ID</th>
                        <th className="text-left py-3 px-4 font-medium">Student</th>
                        <th className="text-left py-3 px-4 font-medium">Amount</th>
                        <th className="text-left py-3 px-4 font-medium">Status</th>
                        <th className="text-left py-3 px-4 font-medium">Date</th>
                        <th className="text-left py-3 px-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredApplications.map((app) => (
                        <tr key={app.id} className="border-b hover:bg-muted/50">
                          <td className="py-3 px-4 font-medium">{app.applicationId}</td>
                          <td className="py-3 px-4">
                            <div>
                              <div className="font-medium">{app.studentName}</div>
                              <div className="text-sm text-muted-foreground">{app.studentId}</div>
                            </div>
                          </td>
                          <td className="py-3 px-4">GHS {app.amountRequested.toLocaleString()}</td>
                          <td className="py-3 px-4">
                            <Badge className={STATUS_COLORS[app.status]}>
                              {STATUS_LABELS[app.status]}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-sm text-muted-foreground">
                            {formatDate(app.submittedAt)}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleViewDetails(app.id)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              {app.status === 'pending' || app.status === 'under_review' ? (
                                <>
                                  <Button 
                                    variant="ghost" 
                                    size="sm"
                                    className="text-green-600"
                                    onClick={() => handleAction(app.id, 'approve')}
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="sm"
                                    className="text-red-600"
                                    onClick={() => handleAction(app.id, 'reject')}
                                  >
                                    <XCircle className="w-4 h-4" />
                                  </Button>
                                </>
                              ) : null}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {filteredApplications.length === 0 && (
                  <div className="text-center py-12">
                    <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">No applications found</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appointments">
            <Card>
              <CardHeader>
                <CardTitle>Scheduled Appointments</CardTitle>
                <CardDescription>View and manage student appointments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {appointments.filter(a => a.status === 'scheduled').map((appointment) => (
                    <Card key={appointment.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-semibold">{appointment.studentName}</div>
                            <div className="text-sm text-muted-foreground">{appointment.studentId}</div>
                            <div className="text-sm mt-2">{appointment.purpose}</div>
                            <div className="text-sm text-muted-foreground mt-1">
                              {formatDate(appointment.date)} at {appointment.timeSlot}
                            </div>
                          </div>
                          <Badge variant="outline">Scheduled</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                {appointments.filter(a => a.status === 'scheduled').length === 0 && (
                  <div className="text-center py-12">
                    <Calendar className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">No scheduled appointments</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Application Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Applications</span>
                    <span className="font-medium">{applications.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pending</span>
                    <span className="font-medium">{pendingApplications.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Approved</span>
                    <span className="font-medium text-green-600">{approvedApplications.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rejected</span>
                    <span className="font-medium text-red-600">
                      {applications.filter(a => a.status === 'rejected').length}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Financial Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Approved</span>
                    <span className="font-medium text-green-600">
                      GHS {totalAmountApproved.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Pending</span>
                    <span className="font-medium text-yellow-600">
                      GHS {totalAmountPending.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Average Loan</span>
                    <span className="font-medium">
                      GHS {applications.length > 0 
                        ? Math.round(applications.reduce((sum, a) => sum + a.amountRequested, 0) / applications.length).toLocaleString()
                        : 0}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    Export Applications
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-2" />
                    View All Students
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Application Details Dialog */}
        <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            {selectedApp && (
              <>
                <DialogHeader>
                  <DialogTitle>Application Details</DialogTitle>
                  <DialogDescription>
                    {selectedApp.applicationId} - Submitted on {formatDate(selectedApp.submittedAt)}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-6 py-4">
                  {/* Status */}
                  <div className={`p-4 rounded-lg ${STATUS_COLORS[selectedApp.status].replace('bg-', 'bg-opacity-10 bg-')}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Status</span>
                      <Badge className={STATUS_COLORS[selectedApp.status]}>
                        {STATUS_LABELS[selectedApp.status]}
                      </Badge>
                    </div>
                  </div>

                  {/* Student Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Student Name</div>
                      <div className="font-medium">{selectedApp.studentName}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Student ID</div>
                      <div className="font-medium">{selectedApp.studentId}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Email</div>
                      <div className="font-medium">{selectedApp.email}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Phone</div>
                      <div className="font-medium">{selectedApp.phone}</div>
                    </div>
                  </div>

                  {/* Academic Info */}
                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-3">Academic Information</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">School</div>
                        <div className="font-medium">{selectedApp.school}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Program</div>
                        <div className="font-medium">{selectedApp.program}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Level</div>
                        <div className="font-medium">{selectedApp.level}</div>
                      </div>
                    </div>
                  </div>

                  {/* Loan Details */}
                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-3">Loan Details</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Amount Requested</div>
                        <div className="font-medium text-primary text-lg">
                          GHS {selectedApp.amountRequested.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <div className="mt-3">
                      <div className="text-sm text-muted-foreground">Reason</div>
                      <div className="font-medium">{selectedApp.reason}</div>
                    </div>
                  </div>

                  {/* Documents */}
                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-3">Uploaded Documents</h4>
                    <div className="space-y-2">
                      {selectedApp.documents.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-primary" />
                            <span>{doc.name}</span>
                          </div>
                          <Badge variant="outline">{doc.type.split('/')[1].toUpperCase()}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Review Notes */}
                  {selectedApp.reviewNotes && (
                    <div className="border-t pt-4">
                      <h4 className="font-medium mb-3">Review Notes</h4>
                      <div className="p-3 bg-muted rounded-lg">
                        {selectedApp.reviewNotes}
                      </div>
                      {selectedApp.reviewedBy && (
                        <div className="text-sm text-muted-foreground mt-2">
                          Reviewed by: {selectedApp.reviewedBy}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <DialogFooter className="gap-2">
                  {(selectedApp.status === 'pending' || selectedApp.status === 'under_review') && (
                    <>
                      <Button 
                        variant="outline" 
                        onClick={() => handleAction(selectedApp.id, 'request_info')}
                      >
                        Request Info
                      </Button>
                      <Button 
                        variant="destructive" 
                        onClick={() => handleAction(selectedApp.id, 'reject')}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                      <Button 
                        onClick={() => handleAction(selectedApp.id, 'approve')}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                    </>
                  )}
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Action Confirmation Dialog */}
        <Dialog open={showActionDialog} onOpenChange={setShowActionDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {actionType === 'approve' && 'Approve Application'}
                {actionType === 'reject' && 'Reject Application'}
                {actionType === 'request_info' && 'Request Additional Information'}
              </DialogTitle>
              <DialogDescription>
                {actionType === 'approve' && 'Are you sure you want to approve this loan application?'}
                {actionType === 'reject' && 'Are you sure you want to reject this loan application?'}
                {actionType === 'request_info' && 'Request additional information from the applicant.'}
              </DialogDescription>
            </DialogHeader>
            
            <div className="py-4">
              <label className="text-sm font-medium mb-2 block">
                {actionType === 'reject' ? 'Rejection Reason' : 'Notes (Optional)'}
              </label>
              <Textarea
                placeholder={
                  actionType === 'reject' 
                    ? 'Provide a reason for rejection...'
                    : 'Add any notes or comments...'
                }
                value={reviewNotes}
                onChange={(e) => setReviewNotes(e.target.value)}
                rows={4}
              />
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowActionDialog(false)}>
                Cancel
              </Button>
              <Button 
                onClick={confirmAction}
                disabled={isProcessing || (actionType === 'reject' && !reviewNotes)}
                variant={actionType === 'reject' ? 'destructive' : 'default'}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    {actionType === 'approve' && <CheckCircle className="w-4 h-4 mr-2" />}
                    {actionType === 'reject' && <XCircle className="w-4 h-4 mr-2" />}
                    Confirm
                  </>
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
