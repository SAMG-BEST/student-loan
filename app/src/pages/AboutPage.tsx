import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  GraduationCap, 
  Target, 
  Eye, 
  Heart,  
  Users, 
  Building2, 
  Landmark,
  Award
} from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      title: 'Excellence',
      description: 'We strive for excellence in education and student support services.',
      icon: Award
    },
    {
      title: 'Accessibility',
      description: 'Making quality education accessible to all deserving students.',
      icon: Heart
    },
    {
      title: 'Innovation',
      description: 'Embracing technology and innovation to enhance learning experiences.',
      icon: Target
    },
    {
      title: 'Integrity',
      description: 'Upholding the highest standards of honesty and transparency.',
      icon: Landmark
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              <Building2 className="w-4 h-4 mr-1" />
              About Our University
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              University of Science, Technology and Entrepreneurship Development
            </h1>
            <p className="text-xl text-primary-foreground/90">
              Empowering the next generation of leaders, innovators, and entrepreneurs
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    The University of Science, Technology and Entrepreneurship Development (USTED) 
                    is a premier institution of higher learning located in Ghana. Established with 
                    a vision to bridge the gap between academic knowledge and practical application, 
                    USTED has grown to become a leading center for innovation and entrepreneurship 
                    education.
                  </p>
                  <p>
                    Our commitment to excellence has positioned us as a top choice for students 
                    seeking quality education in science, technology, and business. With state-of-the-art 
                    facilities and a dedicated faculty, we provide an environment that nurtures 
                    creativity, critical thinking, and professional growth.
                  </p>
                  <p>
                    At USTED, we believe that financial constraints should never be a barrier to 
                    education. Our Student Loan Office is dedicated to helping students access the 
                    financial support they need to achieve their academic goals.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-4xl font-bold text-primary mb-2">15+</div>
                    <div className="text-sm text-muted-foreground">Years of Excellence</div>
                  </CardContent>
                </Card>
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-4xl font-bold text-primary mb-2">10K+</div>
                    <div className="text-sm text-muted-foreground">Students Enrolled</div>
                  </CardContent>
                </Card>
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-4xl font-bold text-primary mb-2">50+</div>
                    <div className="text-sm text-muted-foreground">Programs Offered</div>
                  </CardContent>
                </Card>
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-4xl font-bold text-primary mb-2">500+</div>
                    <div className="text-sm text-muted-foreground">Faculty Members</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Mission */}
            <Card className="h-full">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To provide quality education that combines theoretical knowledge with practical 
                  skills, fostering innovation, entrepreneurship, and leadership. We are committed 
                  to producing graduates who are equipped to drive positive change in their 
                  communities and contribute to national development.
                </p>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="h-full">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To become a globally recognized center of excellence in science, technology, 
                  and entrepreneurship education, producing innovative leaders who transform 
                  industries and create sustainable solutions for societal challenges.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at USTED
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="h-full text-center">
                <CardContent className="p-6">
<div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    {React.createElement(value.icon, { className: "w-7 h-7 text-primary" })}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Student Loan Office Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <GraduationCap className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Student Loan Office</h2>
              <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                Supporting Your Educational Journey
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-white/10 border-white/20 text-white">
                <CardHeader>
                  <CardTitle>Our Commitment</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-primary-foreground/90">
                    The USTED Student Loan Office is dedicated to ensuring that financial 
                    constraints do not prevent deserving students from accessing quality 
                    education. We work tirelessly to provide timely financial assistance 
                    and guidance to help students focus on their academic pursuits.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-white/10 border-white/20 text-white">
                <CardHeader>
                  <CardTitle>Services We Offer</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-primary-foreground/90">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      Student loan processing and disbursement
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      Financial aid counseling and guidance
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      Scholarship information and assistance
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      Loan repayment planning and support
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
            
            <div className="mt-8 text-center">
              <Card className="bg-white/10 border-white/20 text-white inline-block">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <Users className="w-8 h-8" />
                    <div className="text-left">
                      <div className="font-semibold">Office Hours</div>
                      <div className="text-sm text-primary-foreground/80">
                        Monday - Friday: 8:00 AM - 5:00 PM
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">University Leadership</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Meet the dedicated team leading USTED towards excellence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { 
                name: 'Prof. Kwame Addo', 
                role: 'Vice Chancellor',
                description: 'Leading the university with over 30 years of academic experience'
              },
              { 
                name: 'Dr. Abena Mensah', 
                role: 'Dean of Student Affairs',
                description: 'Committed to student welfare and academic success'
              },
              { 
                name: 'Mr. Emmanuel Owusu', 
                role: 'Director, Student Loan Office',
                description: 'Ensuring efficient financial assistance for all students'
              }
            ].map((leader, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">
                      {leader.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg">{leader.name}</h3>
                  <p className="text-primary text-sm mb-2">{leader.role}</p>
                  <p className="text-sm text-muted-foreground">{leader.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
