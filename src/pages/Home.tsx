import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookOpen, Users, Award, TrendingUp, ChevronRight, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

const Home = () => {
  const featuredCourses = [
    {
      id: 1,
      title: "Dasar Pemrograman",
      faculty: "Fakultas Sains and Technology",
      instructor: "Dr. Ahmad Fauzi",
      students: 245,
      progress: 0,
      image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400",
      category: "Programming"
    },
    {
      id: 2,
      title: "PIF1210 A - Tata Tulis Karya Ilmiah",
      faculty: "Fakultas Sains and Technology", 
      instructor: "Prof. Siti Nurhaliza",
      students: 189,
      progress: 0,
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400",
      category: "Academic Writing"
    },
    {
      id: 3,
      title: "PIF1209 A - Islamic Interpersonal Skill",
      faculty: "Fakultas Tarbiyah and Keguruan",
      instructor: "Dr. Muhammad Hasan",
      students: 312,
      progress: 0,
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400",
      category: "Islamic Studies"
    },
    {
      id: 4,
      title: "PIF1208 A - Algorithm and Pemographic",
      faculty: "Fakultas Sains and Technology",
      instructor: "Dr. Fitri Amelia",
      students: 198,
      progress: 0,
      image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400",
      category: "Computer Science"
    }
  ];

  const faculties = [
    { name: "Fakultas Sains and Technology", courses: 141, color: "bg-primary" },
    { name: "Fakultas Tarbiyah and Keguruan", courses: 98, color: "bg-accent" },
    { name: "Fakultas Syariah dan Hukum", courses: 76, color: "bg-success" },
    { name: "Fakultas Dakwah and Ilmu Komunikasi", courses: 54, color: "bg-info" },
    { name: "Fakultas Ekonomi and Ilmu Sosial", courses: 1, color: "bg-warning" },
    { name: "Fakultas Pertanian and Peternakan", courses: 1, color: "bg-destructive" },
    { name: "Fakultas Ushuluddin", courses: 43, color: "bg-primary-light" },
    { name: "Fakultas Psikologi", courses: 4, color: "bg-accent" }
  ];

  const stats = [
    { icon: BookOpen, label: "Total Courses", value: "418+", color: "text-primary" },
    { icon: Users, label: "Active Students", value: "12,500+", color: "text-accent" },
    { icon: Award, label: "Certifications", value: "5,200+", color: "text-success" },
    { icon: TrendingUp, label: "Completion Rate", value: "87%", color: "text-info" }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200')] bg-cover bg-center opacity-10" />
        <div className="container relative">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4 bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30">
              Welcome to E-Learning Platform
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl animate-fade-in">
              Welcome to the e-learning website of Sultan Sharif Kasim State Islamic University Riau
            </h1>
            <p className="mb-8 text-lg text-primary-foreground/90 md:text-xl animate-slide-up">
              Discover a modern learning experience with interactive courses, comprehensive materials, and flexible learning schedules
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
              <Link to="/courses">
                <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  Explore Courses
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Go to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted/50">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className={`rounded-lg bg-primary/10 p-3 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Promoted Courses Section */}
      <section className="py-16">
        <div className="container">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Promoted Courses</h2>
              <p className="mt-2 text-muted-foreground">Start learning with our featured courses</p>
            </div>
            <Link to="/courses">
              <Button variant="outline">
                View All
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featuredCourses.map((course, index) => (
              <Card key={course.id} className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all hover:-translate-y-1 animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="relative h-48 overflow-hidden bg-muted">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-110"
                  />
                  <Badge className="absolute top-3 right-3 bg-primary">
                    {course.category}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="line-clamp-2 text-lg group-hover:text-primary transition-colors">
                    {course.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-1">
                    {course.faculty}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Instructor:</span>
                      <span className="font-medium">{course.instructor}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Students:</span>
                      <span className="font-medium">{course.students}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant="outline">
                    View Course
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Course Categories Section */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">Course Categories</h2>
            <p className="mt-2 text-muted-foreground">Browse courses by faculty</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {faculties.map((faculty, index) => (
              <Card 
                key={index} 
                className="group cursor-pointer border-l-4 hover:border-l-primary transition-all hover:shadow-lg animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-base group-hover:text-primary transition-colors">
                        {faculty.name}
                      </CardTitle>
                      <CardDescription className="mt-2">
                        {faculty.courses} {faculty.courses === 1 ? 'course' : 'courses'} available
                      </CardDescription>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link to="/courses">
              <Button size="lg">
                Browse All Courses
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-primary">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl">
              Ready to Start Learning?
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/90">
              Join thousands of students already learning on our platform
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
