import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Stethoscope, Calendar, Users, FileText, Video, User, Clock, Loader2 } from "lucide-react";
import ProfileDropdown from "@/components/ProfileDropdown";
import NotificationDropdown from "@/components/NotificationDropdown";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

const DoctorDashboard = () => {
  const { user, profile, role, loading } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [stats, setStats] = useState({ totalPatients: 0, todayAppointments: 0, videoConsultations: 0, pendingRecords: 0 });
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!loading && (!user || role !== "doctor")) {
      navigate("/auth?tab=login");
    }
  }, [user, role, loading, navigate]);

  useEffect(() => {
    if (user && role === "doctor") {
      fetchData();
    }
  }, [user, role]);

  const fetchData = async () => {
    setLoadingData(true);
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const [appointmentsRes] = await Promise.all([
        supabase.from("appointments").select("*").eq("doctor_id", user!.id).gte("scheduled_at", today.toISOString()).lt("scheduled_at", tomorrow.toISOString()).order("scheduled_at", { ascending: true })
      ]);
      
      setAppointments(appointmentsRes.data || []);
      
      const videoCount = (appointmentsRes.data || []).filter(a => a.appointment_type === "video").length;
      setStats({
        totalPatients: 0,
        todayAppointments: appointmentsRes.data?.length || 0,
        videoConsultations: videoCount,
        pendingRecords: 0
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoadingData(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const userName = profile?.full_name || "Doctor";
  const greeting = new Date().getHours() < 12 ? "Good morning" : new Date().getHours() < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Stethoscope className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">HealthSphere X</span>
          </Link>
          <div className="flex items-center gap-2">
            <NotificationDropdown />
            <ProfileDropdown 
              userName={userName}
              userEmail={profile?.email || ""}
              userRole="doctor"
              avatarUrl={profile?.avatar_url}
            />
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{greeting}, Dr. {userName.split(" ").pop()}!</h1>
          <p className="text-muted-foreground">
            {stats.todayAppointments > 0 
              ? `You have ${stats.todayAppointments} appointment${stats.todayAppointments > 1 ? 's' : ''} scheduled today`
              : "No appointments scheduled for today"}
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-primary/30 bg-gradient-to-br from-card to-primary/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Today's Appointments</p>
                  <p className="text-3xl font-bold text-primary">{stats.todayAppointments}</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-xl">
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-secondary/30 bg-gradient-to-br from-card to-secondary/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Patients</p>
                  <p className="text-3xl font-bold text-secondary">{stats.totalPatients}</p>
                </div>
                <div className="bg-secondary/10 p-3 rounded-xl">
                  <Users className="h-8 w-8 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/30 bg-gradient-to-br from-card to-accent/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Video Consultations</p>
                  <p className="text-3xl font-bold text-accent">{stats.videoConsultations}</p>
                </div>
                <div className="bg-accent/10 p-3 rounded-xl">
                  <Video className="h-8 w-8 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/30 bg-gradient-to-br from-card to-primary/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Pending Records</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{stats.pendingRecords}</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-xl">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Today's Schedule */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>Your appointments for {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {loadingData ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : appointments.length > 0 ? (
                appointments.map((apt) => (
                  <div key={apt.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">Patient Appointment</h4>
                          <Badge variant="outline" className="text-xs capitalize">
                            {apt.appointment_type}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {new Date(apt.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={apt.status === "confirmed" ? "default" : "secondary"} className="capitalize">
                        {apt.status}
                      </Badge>
                      {apt.appointment_type === "video" && (
                        <Button size="sm">
                          <Video className="h-3 w-3 mr-1" />
                          Join
                        </Button>
                      )}
                      {apt.appointment_type === "in-person" && (
                        <Button size="sm" variant="outline">View</Button>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No appointments scheduled for today</p>
                </div>
              )}
              <Button className="w-full" variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                View Full Schedule
              </Button>
            </CardContent>
          </Card>

          {/* Recent Patients */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Recent Patients</CardTitle>
              <CardDescription>Patients you've seen recently</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-center py-8 text-muted-foreground">
                <User className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No recent patients</p>
                <p className="text-sm mt-1">Patient history will appear here</p>
              </div>
              <Button className="w-full" variant="outline">
                <Users className="h-4 w-4 mr-2" />
                View All Patients
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-6 border-border">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-auto py-4 flex-col">
                <FileText className="h-6 w-6 mb-2" />
                Create Prescription
              </Button>
              <Button variant="outline" className="h-auto py-4 flex-col">
                <Users className="h-6 w-6 mb-2" />
                Add New Patient
              </Button>
              <Button variant="outline" className="h-auto py-4 flex-col">
                <Calendar className="h-6 w-6 mb-2" />
                Manage Schedule
              </Button>
              <Button variant="outline" className="h-auto py-4 flex-col">
                <Video className="h-6 w-6 mb-2" />
                Start Consultation
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DoctorDashboard;
