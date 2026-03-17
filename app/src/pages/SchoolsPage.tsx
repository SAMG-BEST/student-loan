import { useApp } from '@/context/AppContext'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Laptop, 
  Briefcase, 
  Cpu, 
  HeartPulse, 
  Sprout,
  GraduationCap,
  Clock,
  BookOpen,
  ChevronRight
} from 'lucide-react'

const schoolIcons: Record<string, React.ElementType> = {
  'scit': Laptop,
  'sbe': Briefcase,
  'soe': Cpu,
  'sahs': HeartPulse,
  'soa': Sprout
}

export default function SchoolsPage() {
  const { schools } = useApp()

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              <GraduationCap className="w-4 h-4 mr-1" />
              Academic Programs
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Schools & Faculties
            </h1>
            <p className="text-xl text-primary-foreground/90">
              Explore our diverse range of academic programs designed to prepare you for success
            </p>
          </div>
        </div>
      </section>

      {/* Schools List */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-8">
            {schools.map((school) => {
              const IconComponent = schoolIcons[school.id] || BookOpen
              
              return (
                <Card key={school.id} className="overflow-hidden">
                  <CardHeader className="bg-muted/50">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-7 h-7 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl mb-2">{school.name}</CardTitle>
                        <CardDescription className="text-base">
                          {school.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-4 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-primary" />
                      Available Programs
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {school.programs.map((program) => (
                        <div 
                          key={program.id} 
                          className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <ChevronRight className="w-4 h-4 text-primary" />
                            <div>
                              <div className="font-medium">{program.name}</div>
                              <div className="text-sm text-muted-foreground flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {program.duration}
                              </div>
                            </div>
                          </div>
                          <Badge variant="outline">{program.id.toUpperCase()}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Application Requirements Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Loan Application Requirements</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                When applying for a student loan, you will need to provide the following information
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Personal Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {[
                      'Full Name (as on student ID)',
                      'Student ID Number',
                      'Valid Email Address',
                      'Phone Number',
                      'Ghana Card / National ID'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Academic Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {[
                      'School / Faculty',
                      'Program of Study',
                      'Current Level (100-400)',
                      'Academic Year',
                      'Current GPA (if applicable)'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Financial Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {[
                      'Amount Requested (GHS)',
                      'Purpose of Loan',
                      'Current Fee Statement',
                      'Previous Loan History (if any)',
                      'Sponsor/Guardian Information'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Required Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {[
                      'Valid Student ID Card',
                      'Current Academic Fee Statement',
                      'Ghana Card / National ID',
                      'Admission Letter (for freshers)',
                      'Bank Account Details'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Apply?</h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Select your school and program, then submit your loan application online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/apply" className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-colors">
              Apply for Student Loan
            </a>
            <a href="/guidelines" className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
              View Guidelines
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
