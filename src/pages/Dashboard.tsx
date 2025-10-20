import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  Calendar,
  ArrowRight,
  PlayCircle,
  Award
} from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const enrolledCourses = [
    {
      id: 1,
      title: "Analisa Proses Bisnis 2D - Genap 2024/2025",
      instructor: "Fitriani Muttakin",
      progress: 35,
      nextDeadline: "Assignment due in 3 days",
      lastAccessed: "2 hours ago",
      color: "bg-primary"
    },
    {
      id: 2,
      title: "IT Entrepreneur 3D Ganjil 2025/2026",
      instructor: "Idria Maita",
      progress: 58,
      nextDeadline: "Quiz available",
      lastAccessed: "1 day ago",
      color: "bg-accent"
    }
  ];

  const recentActivity = [
    { action: "Completed", item: "Module 3: Introduction to React", time: "2 hours ago", icon: CheckCircle2, color: "text-success" },
    { action: "Started", item: "Assignment: Web Design Project", time: "5 hours ago", icon: PlayCircle, color: "text-info" },
    { action: "Achieved", item: "Quiz Score: 95%", time: "1 day ago", icon: Award, color: "text-warning" },
    { action: "Joined", item: "Discussion Forum", time: "2 days ago", icon: BookOpen, color: "text-primary" }
  ];

  const upcomingDeadlines = [
    { title: "Business Process Analysis - Final Project", date: "Oct 23, 2025", course: "Analisa Proses Bisnis 2D" },
    { title: "Entrepreneurship Case Study", date: "Oct 25, 2025", course: "IT Entrepreneur 3D" },
    { title: "Weekly Quiz - Chapter 5", date: "Oct 27, 2025", course: "Analisa Proses Bisnis 2D" }
  ];

  const stats = [
    { label: "Courses Enrolled", value: "2", icon: BookOpen, color: "bg-primary/10 text-primary" },
    { label: "Hours Learned", value: "24.5", icon: Clock, color: "bg-accent/10 text-accent" },
    { label: "Completed", value: "12", icon: CheckCircle2, color: "bg-success/10 text-success" },
    { label: "Average Score", value: "87%", icon: TrendingUp, color: "bg-info/10 text-info" }
  ];

  return (
    <Layout>
      <div className="container py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, Student!</h1>
          <p className="text-muted-foreground">Here's your learning progress overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content - 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* My Courses */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>My Courses</CardTitle>
                    <CardDescription>Continue where you left off</CardDescription>
                  </div>
                  <Link to="/courses">
                    <Button variant="outline" size="sm">
                      View All
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {enrolledCourses.map((course) => (
                  <Card key={course.id} className="group hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className={`flex-shrink-0 w-16 h-16 ${course.color} rounded-lg flex items-center justify-center`}>
                          <BookOpen className="h-8 w-8 text-primary-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                            {course.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            Instructor: {course.instructor}
                          </p>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Progress</span>
                              <span className="font-medium">{course.progress}%</span>
                            </div>
                            <Progress value={course.progress} className="h-2" />
                            <div className="flex items-center justify-between text-sm">
                              <Badge variant="outline" className="text-xs">
                                {course.nextDeadline}
                              </Badge>
                              <span className="text-muted-foreground">{course.lastAccessed}</span>
                            </div>
                          </div>
                        </div>
                        <Button size="sm" className="flex-shrink-0">
                          Continue
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                <Link to="/courses">
                  <Button variant="outline" className="w-full">
                    Browse More Courses
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest learning activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-4 pb-4 border-b last:border-0 last:pb-0">
                      <div className={`flex-shrink-0 p-2 rounded-lg bg-muted ${activity.color}`}>
                        <activity.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.item}</p>
                      </div>
                      <span className="text-xs text-muted-foreground flex-shrink-0">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - 1 column */}
          <div className="space-y-6">
            {/* Upcoming Deadlines */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Upcoming Deadlines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingDeadlines.map((deadline, index) => (
                  <div key={index} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex flex-col items-center justify-center">
                      <span className="text-xs font-semibold text-primary">
                        {deadline.date.split(' ')[1].replace(',', '')}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {deadline.date.split(' ')[0]}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm mb-1">{deadline.title}</p>
                      <p className="text-xs text-muted-foreground">{deadline.course}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Browse Courses
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="mr-2 h-4 w-4" />
                  View Calendar
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Award className="mr-2 h-4 w-4" />
                  My Certificates
                </Button>
              </CardContent>
            </Card>

            {/* Learning Streak */}
            <Card className="bg-gradient-primary text-primary-foreground">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm opacity-90">Learning Streak</p>
                    <p className="text-3xl font-bold">7 Days</p>
                  </div>
                  <div className="p-3 bg-primary-foreground/20 rounded-lg">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                </div>
                <p className="text-sm opacity-90">Keep it up! You're doing great 🔥</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
