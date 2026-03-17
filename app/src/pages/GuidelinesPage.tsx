import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import { 
  BookOpen, 
  CheckCircle, 
  AlertTriangle, 
  FileText, 
  DollarSign, 
  Calendar,
  ArrowRight,
  GraduationCap,
  Info
} from 'lucide-react'

export default function GuidelinesPage() {
  const eligibilityCriteria = [
    'Must be a registered student of USTED',
    'Must have a valid student ID card',
    'Must be in good academic standing (GPA 2.0 or above)',
    'Must not have any outstanding loans in default',
    'Must provide valid supporting documents',
    'Must have a valid bank account for disbursement'
  ]

  const requiredDocuments = [
    { name: 'Valid Student ID Card', description: 'Current academic year student ID' },
    { name: 'Fee Statement', description: 'Current semester/academic year fee statement' },
    { name: 'Ghana Card', description: 'Valid Ghana Card or National ID' },
    { name: 'Admission Letter', description: 'For first-year students' },
    { name: 'Bank Account Details', description: 'Valid bank account for loan disbursement' },
    { name: 'Academic Transcript', description: 'Most recent academic results' }
  ]

  const loanTypes = [
    {
      name: 'Tuition Loan',
      maxAmount: 'GHS 8,000',
      description: 'Covers tuition fees for the academic year',
      repayment: '12 months after graduation'
    },
    {
      name: 'Accommodation Loan',
      maxAmount: 'GHS 3,000',
      description: 'Covers on-campus or off-campus accommodation',
      repayment: '12 months after graduation'
    },
    {
      name: 'Book & Materials Loan',
      maxAmount: 'GHS 1,500',
      description: 'For textbooks, stationery, and study materials',
      repayment: '6 months after graduation'
    },
    {
      name: 'Emergency Loan',
      maxAmount: 'GHS 2,000',
      description: 'For unexpected financial emergencies',
      repayment: '3 months'
    }
  ]

  const applicationSteps = [
    {
      step: 1,
      title: 'Create an Account',
      description: 'Register on the USTED Student Loan Portal using your student ID'
    },
    {
      step: 2,
      title: 'Complete Application',
      description: 'Fill out the online loan application form with accurate information'
    },
    {
      step: 3,
      title: 'Upload Documents',
      description: 'Upload all required supporting documents in PDF or image format'
    },
    {
      step: 4,
      title: 'Submit Application',
      description: 'Review and submit your application for processing'
    },
    {
      step: 5,
      title: 'Wait for Review',
      description: 'Loan officers will review your application within 5-7 working days'
    },
    {
      step: 6,
      title: 'Receive Decision',
      description: 'You will be notified via email and SMS of the decision'
    }
  ]

  const faqs = [
    {
      question: 'How long does the application process take?',
      answer: 'The loan application review process typically takes 5-7 working days. You will be notified via email and SMS once a decision has been made.'
    },
    {
      question: 'Can I apply for multiple loans at once?',
      answer: 'Yes, you can apply for different types of loans (tuition, accommodation, books) simultaneously, but the total amount cannot exceed GHS 10,000 per academic year.'
    },
    {
      question: 'What happens if my application is rejected?',
      answer: 'If your application is rejected, you will receive a notification with the reason. You can address the issues and reapply after 30 days.'
    },
    {
      question: 'How will I receive the loan funds?',
      answer: 'Approved loans are disbursed directly to your registered bank account within 3-5 working days of approval.'
    },
    {
      question: 'When do I need to start repaying the loan?',
      answer: 'Repayment typically begins 6-12 months after graduation, depending on the loan type. Emergency loans have shorter repayment periods.'
    },
    {
      question: 'Can I check my application status online?',
      answer: 'Yes, you can track your application status in real-time through the Student Loan Portal using your application ID.'
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              <BookOpen className="w-4 h-4 mr-1" />
              Financial Aid Guidelines
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Student Loan Guidelines
            </h1>
            <p className="text-xl text-primary-foreground/90">
              Everything you need to know about applying for student loans at USTED
            </p>
          </div>
        </div>
      </section>

      {/* Eligibility Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <CardTitle>Eligibility Criteria</CardTitle>
                  <CardDescription>
                    To qualify for a student loan, you must meet the following requirements
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {eligibilityCriteria.map((criteria, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{criteria}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                    <AlertTriangle className="w-6 h-6 text-orange-600" />
                  </div>
                  <CardTitle>Important Notes</CardTitle>
                  <CardDescription>
                    Please read these important points before applying
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Alert className="mb-4">
                    <Info className="w-4 h-4" />
                    <AlertDescription>
                      Maximum loan amount per academic year is GHS 10,000
                    </AlertDescription>
                  </Alert>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm">All information provided must be accurate and verifiable</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm">False information will result in immediate rejection</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm">Loans are subject to availability of funds</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm">Priority is given to students in good academic standing</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Required Documents</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Prepare these documents before starting your application
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {requiredDocuments.map((doc, index) => (
                <Card key={index}>
                  <CardContent className="p-4 flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">{doc.name}</div>
                      <div className="text-sm text-muted-foreground">{doc.description}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Loan Types */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Types of Loans Available</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                USTED offers various loan options to meet different student needs
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {loanTypes.map((loan, index) => (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-primary" />
                      </div>
                      <Badge variant="outline">Max: {loan.maxAmount}</Badge>
                    </div>
                    <CardTitle>{loan.name}</CardTitle>
                    <CardDescription>{loan.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      Repayment: {loan.repayment}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Application Steps */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">How to Apply</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Follow these simple steps to apply for a student loan
              </p>
            </div>
            
            <div className="space-y-4">
              {applicationSteps.map((step, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-lg font-bold text-primary-foreground">{step.step}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Find answers to common questions about student loans
              </p>
            </div>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">Q</span>
                      </div>
                      {faq.question}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="pl-9 text-muted-foreground">
                      {faq.answer}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <GraduationCap className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Ready to Apply?</h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Start your loan application today and take the next step towards achieving your academic goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/apply">
              <Button size="lg" variant="secondary" className="gap-2">
                Apply for Loan
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="gap-2 border-white/30 text-white hover:bg-white/10">
                Contact Loan Office
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
