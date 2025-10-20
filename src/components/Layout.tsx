import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Bell, User, BookOpen, LayoutDashboard, GraduationCap, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  const NavLinks = () => (
    <>
      <Link to="/">
        <Button 
          variant={isActive("/") ? "default" : "ghost"}
          className="w-full justify-start"
        >
          <BookOpen className="mr-2 h-4 w-4" />
          Home
        </Button>
      </Link>
      <Link to="/dashboard">
        <Button 
          variant={isActive("/dashboard") ? "default" : "ghost"}
          className="w-full justify-start"
        >
          <LayoutDashboard className="mr-2 h-4 w-4" />
          Dashboard
        </Button>
      </Link>
      <Link to="/courses">
        <Button 
          variant={isActive("/courses") ? "default" : "ghost"}
          className="w-full justify-start"
        >
          <GraduationCap className="mr-2 h-4 w-4" />
          My Courses
        </Button>
      </Link>
    </>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center gap-4">
          {/* Logo */}
          {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/suska.png"
            alt="UIN Suska Riau"
            className="h-10 w-10 rounded-lg object-contain"
          />
          <div className="hidden md:block">
            <h1 className="text-lg font-bold text-foreground">UIN SUSKA RIAU</h1>
            <p className="text-xs text-muted-foreground">E-Learning Platform</p>
          </div>
        </Link>


          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:flex-1 md:items-center md:gap-2 md:ml-8">
            <NavLinks />
          </nav>

          {/* Search */}
          <div className="flex-1 md:flex-none md:w-64">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search courses..."
                className="pl-9"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64">
                <div className="flex flex-col gap-2 mt-8">
                  <NavLinks />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container py-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-lg font-bold mb-4">E-Learning UIN SUSKA RIAU</h3>
              <p className="text-sm text-muted-foreground">
                Platform pembelajaran digital untuk mahasiswa UIN Sultan Sharif Kasim Riau
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Jl. Subrantas Km. 15, Pekanbaru, Riau</p>
                <p>28293</p>
                <p>Email: admin-elearning@uin-suska.ac.id</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <Link to="/" className="block text-muted-foreground hover:text-primary">
                  Home
                </Link>
                <Link to="/courses" className="block text-muted-foreground hover:text-primary">
                  All Courses
                </Link>
                <Link to="/dashboard" className="block text-muted-foreground hover:text-primary">
                  Dashboard
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            © 2025 PTIPD UIN SUSKA RIAU. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
