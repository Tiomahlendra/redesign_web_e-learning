import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter, 
  BookOpen, 
  Users, 
  Clock,
  ArrowRight,
  Star
} from "lucide-react";
import { useState } from "react";

const Courses = () => {
  const [searchQuery, setSearchQuery] = useState("");
  
  const allCourses = [
    {
      id: 1,
      title: "Analisa Proses Bisnis 2D - Genap 2024/2025",
      faculty: "Fakultas Sains and Technology",
      instructor: "Fitriani Muttakin",
      students: 245,
      duration: "14 weeks",
      rating: 4.8,
      enrolled: true,
      progress: 35,
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400",
      category: "Business"
    },
    {
      id: 2,
      title: "IT Entrepreneur 3D Ganjil 2025/2026",
      faculty: "Fakultas Sains and Technology",
      instructor: "Idria Maita",
      students: 189,
      duration: "12 weeks",
      rating: 4.6,
      enrolled: true,
      progress: 58,
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400",
      category: "Entrepreneurship"
    },
    {
      id: 3,
      title: "Dasar Pemrograman",
      faculty: "Fakultas Sains and Technology",
      instructor: "Dr. Ahmad Fauzi",
      students: 312,
      duration: "16 weeks",
      rating: 4.9,
      enrolled: false,
      image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400",
      category: "Programming"
    },
    {
      id: 4,
      title: "PIF1210 A - Tata Tulis Karya Ilmiah",
      faculty: "Fakultas Sains and Technology",
      instructor: "Prof. Siti Nurhaliza",
      students: 198,
      duration: "10 weeks",
      rating: 4.7,
      enrolled: false,
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400",
      category: "Academic Writing"
    },
    {
      id: 5,
      title: "PIF1209 A - Islamic Interpersonal Skill",
      faculty: "Fakultas Tarbiyah and Keguruan",
      instructor: "Dr. Muhammad Hasan",
      students: 276,
      duration: "12 weeks",
      rating: 4.8,
      enrolled: false,
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400",
      category: "Islamic Studies"
    },
    {
      id: 6,
      title: "PIF1208 A - Algorithm and Pemographic",
      faculty: "Fakultas Sains and Technology",
      instructor: "Dr. Fitri Amelia",
      students: 234,
      duration: "14 weeks",
      rating: 4.5,
      enrolled: false,
      image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400",
      category: "Computer Science"
    },
    {
      id: 7,
      title: "Database Management Systems",
      faculty: "Fakultas Sains and Technology",
      instructor: "Dr. Budi Santoso",
      students: 189,
      duration: "14 weeks",
      rating: 4.7,
      enrolled: false,
      image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400",
      category: "Database"
    },
    {
      id: 8,
      title: "Islamic Economics Principles",
      faculty: "Fakultas Ekonomi and Ilmu Sosial",
      instructor: "Prof. Dr. Ahmad Ridwan",
      students: 156,
      duration: "12 weeks",
      rating: 4.6,
      enrolled: false,
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400",
      category: "Economics"
    }
  ];

  const filteredCourses = allCourses.filter(course =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.faculty.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const enrolledCourses = filteredCourses.filter(c => c.enrolled);
  const availableCourses = filteredCourses.filter(c => !c.enrolled);

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Courses</h1>
          <p className="text-muted-foreground">Manage and explore your learning journey</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search courses, instructors, or faculties..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>

        {/* Enrolled Courses */}
        {enrolledCourses.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Currently Enrolled</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {enrolledCourses.map((course, index) => (
                <Card key={course.id} className="group overflow-hidden hover:shadow-lg transition-all animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                  <div className="relative h-48 overflow-hidden bg-muted">
                    <img 
                      src={course.image} 
                      alt={course.title}
                      className="h-full w-full object-cover transition-transform group-hover:scale-110"
                    />
                    <Badge className="absolute top-3 right-3 bg-success">
                      Enrolled
                    </Badge>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                      <Badge variant="outline" className="text-white border-white">
                        {course.category}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                      {course.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-1">
                      {course.faculty}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Users className="h-4 w-4" />
                        {course.students} students
                      </span>
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {course.duration}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{course.progress}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary transition-all" 
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">
                      Continue Learning
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* All Available Courses */}
        <div>
          <h2 className="text-2xl font-bold mb-6">All Courses</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {availableCourses.map((course, index) => (
              <Card key={course.id} className="group overflow-hidden hover:shadow-lg transition-all animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                <div className="relative h-40 overflow-hidden bg-muted">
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
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="h-4 w-4 fill-warning text-warning" />
                    <span className="text-sm font-medium">{course.rating}</span>
                    <span className="text-xs text-muted-foreground">({course.students})</span>
                  </div>
                  <CardTitle className="line-clamp-2 text-base group-hover:text-primary transition-colors">
                    {course.title}
                  </CardTitle>
                  <CardDescription className="text-xs line-clamp-1">
                    {course.instructor}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {course.students}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {course.duration}
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    <BookOpen className="mr-2 h-4 w-4" />
                    View Course
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No courses found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Courses;
