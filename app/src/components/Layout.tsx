import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '@/context/AppContext'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  GraduationCap,
  Menu,
  X,
  FileText,
  Search,
  BookOpen,
  Phone,
  LogOut,
  Bell,
  Calendar,
  LayoutDashboard,
  ChevronDown
} from 'lucide-react'
import { useState } from 'react'

export default function Layout() {
  const { user, isAuthenticated, logout, unreadCount } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navLinks = [
    { path: '/', label: 'Home', icon: null },
    { path: '/about', label: 'About USTED', icon: null },
    { path: '/schools', label: 'Schools', icon: null },
    { path: '/guidelines', label: 'Guidelines', icon: null },
    { path: '/contact', label: 'Contact', icon: null },
  ]

  const studentLinks = [
    { path: '/apply', label: 'Apply for Loan', icon: FileText },
    { path: '/track', label: 'Track Application', icon: Search },
    { path: '/appointments', label: 'Book Appointment', icon: Calendar },
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <div className="font-bold text-lg leading-tight">USTED</div>
                <div className="text-xs text-muted-foreground">Student Loan Portal</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2">
              {isAuthenticated ? (
                <>
                  {/* Notifications */}
                  <Link to="/notifications">
                    <Button variant="ghost" size="icon" className="relative">
                      <Bell className="w-5 h-5" />
                      {unreadCount > 0 && (
                        <Badge 
                          variant="destructive" 
                          className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                        >
                          {unreadCount}
                        </Badge>
                      )}
                    </Button>
                  </Link>

                  {/* User Menu */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-sm">
                            {user?.fullName?.split(' ').map(n => n[0]).join('') || 'U'}
                          </AvatarFallback>
                        </Avatar>
                        <span className="hidden sm:inline text-sm font-medium">{user?.fullName}</span>
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <div className="px-2 py-1.5">
                        <p className="text-sm font-medium">{user?.fullName}</p>
                        <p className="text-xs text-muted-foreground">{user?.studentId}</p>
                      </div>
                      <DropdownMenuSeparator />
                      {user?.role === 'student' && (
                        <>
                          <DropdownMenuItem onClick={() => navigate('/dashboard')}>
                            <LayoutDashboard className="w-4 h-4 mr-2" />
                            My Dashboard
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => navigate('/apply')}>
                            <FileText className="w-4 h-4 mr-2" />
                            Apply for Loan
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => navigate('/track')}>
                            <Search className="w-4 h-4 mr-2" />
                            Track Application
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => navigate('/appointments')}>
                            <Calendar className="w-4 h-4 mr-2" />
                            My Appointments
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                        </>
                      )}
                      {(user?.role === 'admin' || user?.role === 'loan_officer') && (
                        <>
                          <DropdownMenuItem onClick={() => navigate('/admin')}>
                            <LayoutDashboard className="w-4 h-4 mr-2" />
                            Admin Dashboard
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                        </>
                      )}
                      <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <Link to="/login">
                    <Button variant="ghost" size="sm">Login</Button>
                  </Link>
                  <Link to="/register" className="hidden sm:block">
                    <Button size="sm">Register</Button>
                  </Link>
                </div>
              )}

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="container mx-auto px-4 py-4 space-y-4">
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      isActive(link.path)
                        ? 'bg-primary/10 text-primary'
                        : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              
              {isAuthenticated && user?.role === 'student' && (
                <>
                  <div className="border-t pt-4">
                    <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Student Actions</p>
                    <div className="flex flex-col gap-2">
                      {studentLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <link.icon className="w-4 h-4" />
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {!isAuthenticated && (
                <div className="border-t pt-4 flex flex-col gap-2">
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full" variant="outline">Login</Button>
                  </Link>
                  <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full">Register</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* About */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-bold">USTED</div>
                  <div className="text-xs text-muted-foreground">University of Science, Technology and Entrepreneurship Development</div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground max-w-md">
                Empowering students through quality education and financial support. 
                Our mission is to make education accessible to all deserving students.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/apply" className="text-sm text-muted-foreground hover:text-foreground">Apply for Loan</Link>
                </li>
                <li>
                  <Link to="/track" className="text-sm text-muted-foreground hover:text-foreground">Track Application</Link>
                </li>
                <li>
                  <Link to="/guidelines" className="text-sm text-muted-foreground hover:text-foreground">Guidelines</Link>
                </li>
                <li>
                  <Link to="/appointments" className="text-sm text-muted-foreground hover:text-foreground">Book Appointment</Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  +233 30 123 4567
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BookOpen className="w-4 h-4" />
                  loans@usted.edu.gh
                </li>
                <li className="text-sm text-muted-foreground">
                  Student Affairs Building, Room 105
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} USTED - University of Science, Technology and Entrepreneurship Development. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
