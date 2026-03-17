import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '@/context/AppContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

import { toast } from 'sonner'
import { 
  FileText, 
  Upload, 
  X, 
  Loader2, 
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Info
} from 'lucide-react'

interface Document {
  id: string
  name: string
  type: string
  size: number
}

export default function ApplyPage() {
  const navigate = useNavigate()
  const { user, submitApplication } = useApp()
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [applicationId, setApplicationId] = useState('')
  const [documents, setDocuments] = useState<Document[]>([])
  
  const [formData, setFormData] = useState({
    amountRequested: '',
    reason: '',
    additionalInfo: ''
  })

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      Array.from(files).forEach(file => {
        const newDoc: Document = {
          id: Date.now().toString() + Math.random().toString(),
          name: file.name,
          type: file.type,
          size: file.size
        }
        setDocuments(prev => [...prev, newDoc])
      })
    }
  }

  const removeDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  const validateStep = () => {
    if (step === 1) {
      if (!formData.amountRequested || parseFloat(formData.amountRequested) <= 0) {
        toast.error('Please enter a valid amount')
        return false
      }
      if (!formData.reason.trim()) {
        toast.error('Please provide a reason for the loan')
        return false
      }
    }
    if (step === 2) {
      if (documents.length === 0) {
        toast.error('Please upload at least one document')
        return false
      }
    }
    return true
  }

  const handleNext = () => {
    if (validateStep()) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    setStep(step - 1)
  }

  const handleSubmit = async () => {
    if (!validateStep()) return

    setIsSubmitting(true)
    
    try {
      const id = await submitApplication({
        studentId: user?.studentId || '',
        studentName: user?.fullName || '',
        email: user?.email || '',
        phone: user?.phone || '',
        school: user?.school || '',
        program: user?.program || '',
        level: user?.level || '',
        amountRequested: parseFloat(formData.amountRequested),
        reason: formData.reason,
        documents: documents.map(d => ({
          id: d.id,
          name: d.name,
          type: d.type,
          url: '#',
          uploadedAt: new Date()
        }))
      })
      
      setApplicationId(id)
      setStep(4)
      toast.success('Application submitted successfully!')
    } catch (error) {
      toast.error('Failed to submit application. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const progress = ((step - 1) / 3) * 100

  // Success State
  if (step === 4) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="text-center">
            <CardContent className="pt-12 pb-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Application Submitted!</h2>
              <p className="text-muted-foreground mb-6">
                Your loan application has been submitted successfully. You can track its status using the application ID below.
              </p>
              
              <div className="bg-muted rounded-lg p-6 mb-8">
                <div className="text-sm text-muted-foreground mb-2">Application ID</div>
                <div className="text-3xl font-bold text-primary font-mono">{applicationId}</div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={() => navigate('/track')}>
                  Track Application
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button variant="outline" onClick={() => navigate('/dashboard')}>
                  Go to Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Apply for Student Loan</h1>
          <p className="text-muted-foreground">
            Complete the form below to submit your loan application
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span>Step {step} of 3</span>
            <span className="text-muted-foreground">
              {step === 1 && 'Loan Details'}
              {step === 2 && 'Document Upload'}
              {step === 3 && 'Review & Submit'}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {step === 1 && 'Loan Details'}
              {step === 2 && 'Upload Documents'}
              {step === 3 && 'Review Application'}
            </CardTitle>
            <CardDescription>
              {step === 1 && 'Enter the loan amount and reason for your application'}
              {step === 2 && 'Upload the required supporting documents'}
              {step === 3 && 'Review your application before submitting'}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Step 1: Loan Details */}
            {step === 1 && (
              <>
                <Alert>
                  <Info className="w-4 h-4" />
                  <AlertDescription>
                    Maximum loan amount is GHS 10,000 per academic year. 
                    The amount approved may vary based on your academic standing and financial need.
                  </AlertDescription>
                </Alert>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Student ID</Label>
                    <Input value={user?.studentId} disabled className="bg-muted" />
                  </div>
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input value={user?.fullName} disabled className="bg-muted" />
                  </div>
                  <div className="space-y-2">
                    <Label>School / Faculty</Label>
                    <Input value={user?.school} disabled className="bg-muted" />
                  </div>
                  <div className="space-y-2">
                    <Label>Program</Label>
                    <Input value={user?.program} disabled className="bg-muted" />
                  </div>
                  <div className="space-y-2">
                    <Label>Level</Label>
                    <Input value={user?.level} disabled className="bg-muted" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount Requested (GHS) *</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="e.g., 5000"
                      value={formData.amountRequested}
                      onChange={(e) => handleChange('amountRequested', e.target.value)}
                      min="100"
                      max="10000"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Financial Assistance *</Label>
                  <Textarea
                    id="reason"
                    placeholder="Please explain why you need this loan and how it will help you..."
                    value={formData.reason}
                    onChange={(e) => handleChange('reason', e.target.value)}
                    rows={4}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="additional">Additional Information (Optional)</Label>
                  <Textarea
                    id="additional"
                    placeholder="Any other information you would like to share..."
                    value={formData.additionalInfo}
                    onChange={(e) => handleChange('additionalInfo', e.target.value)}
                    rows={3}
                  />
                </div>
              </>
            )}

            {/* Step 2: Document Upload */}
            {step === 2 && (
              <>
                <Alert>
                  <Info className="w-4 h-4" />
                  <AlertDescription>
                    Please upload clear, legible copies of the required documents. 
                    Accepted formats: PDF, JPG, PNG (max 5MB per file).
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                    <Upload className="w-10 h-10 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-sm font-medium mb-2">Click to upload or drag and drop</p>
                    <p className="text-xs text-muted-foreground mb-4">
                      PDF, JPG, or PNG up to 5MB each
                    </p>
                    <Input
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <Label htmlFor="file-upload">
                      <Button type="button" variant="outline" className="cursor-pointer" asChild>
                        <span>Select Files</span>
                      </Button>
                    </Label>
                  </div>

                  {documents.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-medium">Uploaded Documents</h4>
                      <div className="space-y-2">
                        {documents.map((doc) => (
                          <div key={doc.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <div className="flex items-center gap-3">
                              <FileText className="w-5 h-5 text-primary" />
                              <div>
                                <div className="text-sm font-medium">{doc.name}</div>
                                <div className="text-xs text-muted-foreground">{formatFileSize(doc.size)}</div>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeDocument(doc.id)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="bg-muted/50 rounded-lg p-4">
                    <h4 className="font-medium mb-2">Required Documents</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        Valid Student ID Card
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        Current Academic Fee Statement
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        Ghana Card / National ID
                      </li>
                    </ul>
                  </div>
                </div>
              </>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="bg-muted/50 rounded-lg p-6 space-y-4">
                  <h3 className="font-semibold text-lg">Application Summary</h3>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Student ID</div>
                      <div className="font-medium">{user?.studentId}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Full Name</div>
                      <div className="font-medium">{user?.fullName}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">School</div>
                      <div className="font-medium">{user?.school}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Program</div>
                      <div className="font-medium">{user?.program}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Level</div>
                      <div className="font-medium">{user?.level}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Amount Requested</div>
                      <div className="font-medium text-primary">GHS {formData.amountRequested}</div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="text-muted-foreground text-sm mb-1">Reason for Loan</div>
                    <div className="text-sm">{formData.reason}</div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="text-muted-foreground text-sm mb-2">Uploaded Documents</div>
                    <div className="flex flex-wrap gap-2">
                      {documents.map((doc) => (
                        <Badge key={doc.id} variant="outline" className="flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          {doc.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <Alert>
                  <Info className="w-4 h-4" />
                  <AlertDescription>
                    By submitting this application, you confirm that all information provided is accurate 
                    and complete. False information may result in rejection of your application.
                  </AlertDescription>
                </Alert>
              </div>
            )}
          </CardContent>

          <CardFooter className="flex justify-between">
            {step > 1 ? (
              <Button variant="outline" onClick={handleBack} disabled={isSubmitting}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            ) : (
              <div></div>
            )}
            
            {step < 3 ? (
              <Button onClick={handleNext}>
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Application
                    <CheckCircle className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
