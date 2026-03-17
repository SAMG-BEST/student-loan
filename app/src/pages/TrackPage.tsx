import { useState } from 'react'
import { useApp } from '@/context/AppContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import { 
  Search, 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Loader2,
  Calendar,
  User,
  School,
  TrendingUp,
  ArrowRight
} from 'lucide-react'
import type { LoanApplication, ApplicationStatus } from '@/types'
import { STATUS_LABELS, STATUS_COLORS } from '@/types'

export default function TrackPage() {
  const { user, getStudentApplications, getApplicationById } = useApp()
  const [searchId, setSearchId] = useState('')
  const [searchedApplication, setSearchedApplication] = useState<LoanApplication | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [searchError, setSearchError] = useState('')

  const myApplications = user ? getStudentApplications(user.studentId) : []

  const handleSearch = async () => {
    if (!searchId.trim()) {
      setSearchError('Please enter an application ID')
      return
    }

    setIsSearching(true)
    setSearchError('')
    setSearchedApplication(null)

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    const application = getApplicationById(searchId.trim())
    
    if (application) {
      setSearchedApplication(application)
    } else {
      setSearchError('Application not found. Please check the ID and try again.')
    }

    setIsSearching(false)
  }

  const getStatusIcon = (status: ApplicationStatus) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'under_review':
        return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
      case 'additional_info_required':
        return <AlertCircle className="w-5 h-5 text-orange-500" />
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />
    }
  }

  const getStatusProgress = (status: ApplicationStatus) => {
    switch (status) {
      case 'approved':
        return 100
      case 'rejected':
        return 100
      case 'under_review':
        return 66
      case 'additional_info_required':
        return 50
      default:
        return 33
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const ApplicationDetails = ({ application }: { application: LoanApplication }) => (
    <div className="space-y-6">
      {/* Status Header */}
      <div className={`p-6 rounded-lg ${STATUS_COLORS[application.status].replace('bg-', 'bg-opacity-10 bg-')}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            {getStatusIcon(application.status)}
            <div>
              <div className="font-semibold text-lg">{STATUS_LABELS[application.status]}</div>
              <div className="text-sm text-muted-foreground">
                Application ID: {application.applicationId}
              </div>
            </div>
          </div>
          <Badge className={STATUS_COLORS[application.status]}>
            {STATUS_LABELS[application.status]}
          </Badge>
        </div>
        <Progress value={getStatusProgress(application.status)} className="h-2" />
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>Submitted</span>
          <span>Under Review</span>
          <span>Decision</span>
        </div>
      </div>

      {/* Application Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <User className="w-5 h-5" />
              Student Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Full Name</span>
              <span className="font-medium">{application.studentName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Student ID</span>
              <span className="font-medium">{application.studentId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Email</span>
              <span className="font-medium">{application.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Phone</span>
              <span className="font-medium">{application.phone}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <School className="w-5 h-5" />
              Academic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">School</span>
              <span className="font-medium">{application.school}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Program</span>
              <span className="font-medium">{application.program}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Level</span>
              <span className="font-medium">{application.level}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Loan Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Loan Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-muted rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary">
                GHS {application.amountRequested.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Amount Requested</div>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <div className="text-2xl font-bold">
                {formatDate(application.submittedAt)}
              </div>
              <div className="text-sm text-muted-foreground">Date Submitted</div>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <div className="text-2xl font-bold">
                {application.documents.length}
              </div>
              <div className="text-sm text-muted-foreground">Documents Uploaded</div>
            </div>
          </div>
          
          <Separator />
          
          <div>
            <div className="text-sm text-muted-foreground mb-2">Reason for Loan</div>
            <div className="text-sm">{application.reason}</div>
          </div>

          {application.reviewNotes && (
            <>
              <Separator />
              <div>
                <div className="text-sm text-muted-foreground mb-2">Review Notes</div>
                <div className="text-sm bg-muted p-3 rounded-lg">{application.reviewNotes}</div>
              </div>
            </>
          )}

          {application.rejectionReason && (
            <>
              <Separator />
              <div>
                <div className="text-sm text-muted-foreground mb-2">Rejection Reason</div>
                <div className="text-sm bg-red-50 text-red-700 p-3 rounded-lg">
                  {application.rejectionReason}
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Documents */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Uploaded Documents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {application.documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-medium">{doc.name}</div>
                    <div className="text-xs text-muted-foreground">
                      Uploaded on {formatDate(doc.uploadedAt)}
                    </div>
                  </div>
                </div>
                <Badge variant="outline">{doc.type.split('/')[1].toUpperCase()}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Application Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-medium">Application Submitted</div>
                <div className="text-sm text-muted-foreground">
                  {formatDate(application.submittedAt)}
                </div>
              </div>
            </div>
            
            {(application.status === 'under_review' || application.status === 'approved' || application.status === 'rejected') && (
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Loader2 className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-medium">Under Review</div>
                  <div className="text-sm text-muted-foreground">
                    Your application is being reviewed by the loan office
                  </div>
                </div>
              </div>
            )}
            
            {application.status === 'approved' && (
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-medium">Application Approved</div>
                  <div className="text-sm text-muted-foreground">
                    Approved on {formatDate(application.updatedAt)}
                  </div>
                </div>
              </div>
            )}
            
            {application.status === 'rejected' && (
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <XCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-medium">Application Rejected</div>
                  <div className="text-sm text-muted-foreground">
                    Rejected on {formatDate(application.updatedAt)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Track Your Application</h1>
          <p className="text-muted-foreground">
            Check the status of your loan application using your application ID
          </p>
        </div>

        {/* Search */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex gap-3">
              <div className="flex-1">
                <Input
                  placeholder="Enter Application ID (e.g., LOAN-2025-001)"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <Button onClick={handleSearch} disabled={isSearching}>
                {isSearching ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Search className="w-4 h-4 mr-2" />
                )}
                Track
              </Button>
            </div>
            
            {searchError && (
              <Alert variant="destructive" className="mt-4">
                <AlertDescription>{searchError}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Search Result */}
        {searchedApplication && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Search Result</h2>
              <Button variant="ghost" size="sm" onClick={() => setSearchedApplication(null)}>
                Clear
              </Button>
            </div>
            <ApplicationDetails application={searchedApplication} />
          </div>
        )}

        {/* My Applications */}
        {myApplications.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">My Applications</h2>
            <div className="space-y-6">
              {myApplications.map((application) => (
                <Card key={application.id} className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setSearchedApplication(application)}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          application.status === 'approved' ? 'bg-green-100' :
                          application.status === 'rejected' ? 'bg-red-100' :
                          application.status === 'under_review' ? 'bg-blue-100' :
                          'bg-yellow-100'
                        }`}>
                          {getStatusIcon(application.status)}
                        </div>
                        <div>
                          <div className="font-semibold">{application.applicationId}</div>
                          <div className="text-sm text-muted-foreground">
                            Submitted on {formatDate(application.submittedAt)}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-primary">
                          GHS {application.amountRequested.toLocaleString()}
                        </div>
                        <Badge className={STATUS_COLORS[application.status]}>
                          {STATUS_LABELS[application.status]}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {myApplications.length === 0 && !searchedApplication && (
          <Card className="text-center py-12">
            <CardContent>
              <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No Applications Yet</h3>
              <p className="text-muted-foreground mb-4">
                You haven't submitted any loan applications yet.
              </p>
              <Button onClick={() => window.location.href = '/apply'}>
                Apply for Loan
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
