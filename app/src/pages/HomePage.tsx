import { Link } from 'react-router-dom'
import { useApp } from '@/context/AppContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  FileText, 
  Search, 
  BookOpen, 
  Phone, 
  Clock, 
  CheckCircle, 
  Users, 
  TrendingUp,
  ArrowRight,
  GraduationCap,
  Shield,
  Bell
} from 'lucide-react'

export default function HomePage() {
  const { isAuthenticated } = useApp()

  const quickActions = [
    {
      title: 'Apply for Student Loan',
      description: 'Submit your loan application online with required documents',
      icon: FileText,
      link: '/apply',
      color: 'bg-blue-500',
      primary: true
    },
    {
      title: 'Track Application',
      description: 'Check the status of your loan application in real-time',
      icon: Search,
      link: '/track',
      color: 'bg-green-500',
      primary: true
    },
    {
      title: 'Financial Aid Guidelines',
      description: 'Learn about eligibility criteria and requirements',
      icon: BookOpen,
      link: '/guidelines',
      color: 'bg-purple-500',
      primary: false
    },
    {
      title: 'Contact Loan Office',
      description: 'Get in touch with our support team for assistance',
      icon: Phone,
      link: '/contact',
      color: 'bg-orange-500',
      primary: false
    }
  ]

  const stats = [
    { label: 'Students Assisted', value: '2,500+', icon: Users },
    { label: 'Loans Approved', value: '₵15M+', icon: TrendingUp },
    { label: 'Avg. Processing Time', value: '5 Days', icon: Clock },
    { label: 'Success Rate', value: '92%', icon: CheckCircle }
  ]

  const features = [
    {
      title: 'Easy Online Application',
      description: 'Apply for student loans from anywhere, anytime. No more long queues at the loan office.',
      icon: FileText
    },
    {
      title: 'Real-Time Tracking',
      description: 'Track your application status and receive updates on your loan request.',
      icon: Search
    },
    {
      title: 'Secure Document Upload',
      description: 'Upload required documents securely through our encrypted platform.',
      icon: Shield
    },
    {
      title: 'Instant Notifications',
      description: 'Get notified via email and SMS about your application status changes.',
      icon: Bell
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 text-sm">
              <GraduationCap className="w-4 h-4 mr-1" />
              University of Science, Technology and Entrepreneurship Development
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              USTED Student Loan & Financial Assistance Portal
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8">
              This platform helps students request financial assistance and student loans online without visiting the loan office physically.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <>
                  <Link to="/apply">
                    <Button size="lg" variant="secondary" className="gap-2">
                      <FileText className="w-5 h-5" />
                      Apply for Loan
                    </Button>
                  </Link>
                  <Link to="/track">
                    <Button size="lg" variant="outline" className="gap-2 border-white/30 text-white hover:bg-white/10">
                      <Search className="w-5 h-5" />
                      Track Application
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/register">
                    <Button size="lg" variant="secondary" className="gap-2">
                      Get Started
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button size="lg" variant="outline" className="gap-2 border-white/30 text-white hover:bg-white/10">
                      Login to Portal
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Quick Actions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Access all loan services quickly and easily through our online portal
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {quickActions.map((action, index) => (
              <Link key={index} to={action.link}>
                <Card className={`h-full hover:shadow-lg transition-shadow cursor-pointer group ${
                  action.primary ? 'border-primary/20' : ''
                }`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <action.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-lg">{action.title}</h3>
                          <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-sm text-muted-foreground">{action.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Use Our Portal?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our digital platform makes applying for student loans easier, faster, and more convenient
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="h-full">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Apply for your student loan in four simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { step: '1', title: 'Register', description: 'Create your student account with your student ID' },
              { step: '2', title: 'Apply', description: 'Fill out the online loan application form' },
              { step: '3', title: 'Upload', description: 'Submit required documents securely' },
              { step: '4', title: 'Track', description: 'Monitor your application status in real-time' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-foreground">{item.step}</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Apply?</h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of USTED students who have successfully secured financial assistance through our portal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {isAuthenticated ? (
              <Link to="/apply">
                <Button size="lg" variant="secondary" className="gap-2">
                  <FileText className="w-5 h-5" />
                  Apply Now
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/register">
                  <Button size="lg" variant="secondary" className="gap-2">
                    Create Account
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/guidelines">
                  <Button size="lg" variant="outline" className="gap-2 border-white/30 text-white hover:bg-white/10">
                    <BookOpen className="w-5 h-5" />
                    Learn More
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
