import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Calendar, FileText, Video, Pill, MessageSquare, Loader2 } from "lucide-react";
import ProfileDropdown from "@/components/ProfileDropdown";
import NotificationDropdown from "@/components/NotificationDropdown";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

const PatientDashboard = () => {
  const { user, profile, role, loading } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [records, setRecords] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!loading && (!user || role !== "patient")) {
      navigate("/auth?tab=login");
    }
  }, [user, role, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    setLoadingData(true);
    try {
      const [appointmentsRes, recordsRes] = await Promise.all([
        supabase.from("appointments").select("*").eq("patient_id", user!.id).order("scheduled_at", { ascending: true }).limit(3),
        supabase.from("health_records").select("*").eq("patient_id", user!.id).order("created_at", { ascending: false }).limit(3)
      ]);
      setAppointments(appointmentsRes.data || []);
      setRecords(recordsRes.data || []);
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

  const userName = profile?.full_name || "User";
  const firstName = userName.split(" ")[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Activity className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">HealthSphere X</span>
          </Link>
          <div className="flex items-center gap-2">
            <NotificationDropdown />
            <ProfileDropdown 
              userName={userName}
              userEmail={profile?.email || ""}
              userRole="patient"
              avatarUrl={profile?.avatar_url}
            />
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {firstName}!</h1>
          <p className="text-muted-foreground">Here's your health overview</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
          <Link to="/patient/appointments/new" className="block">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-border h-full hover:border-primary/30">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <Calendar className="h-10 w-10 text-primary mb-3" />
                <h3 className="font-semibold text-sm">Book Appointment</h3>
              </CardContent>
            </Card>
          </Link>
          
          <Link to="/patient/records" className="block">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-border h-full hover:border-primary/30">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <FileText className="h-10 w-10 text-primary mb-3" />
                <h3 className="font-semibold text-sm">Health Records</h3>
              </CardContent>
            </Card>
          </Link>
          
          <Link to="/patient/consultation" className="block">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-border h-full hover:border-primary/30">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <Video className="h-10 w-10 text-primary mb-3" />
                <h3 className="font-semibold text-sm">Video Consult</h3>
              </CardContent>
            </Card>
          </Link>

          <Link to="/patient/prescriptions" className="block">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-border h-full hover:border-secondary/30">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <Pill className="h-10 w-10 text-secondary mb-3" />
                <h3 className="font-semibold text-sm">Prescriptions</h3>
              </CardContent>
            </Card>
          </Link>

          <Link to="/patient/messages" className="block">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-border h-full hover:border-accent/30">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <MessageSquare className="h-10 w-10 text-accent mb-3" />
                <h3 className="font-semibold text-sm">Messages</h3>
              </CardContent>
            </Card>
          </Link>
          
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-border h-full hover:border-primary/30">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <Activity className="h-10 w-10 text-primary mb-3" />
              <h3 className="font-semibold text-sm">Health Metrics</h3>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Upcoming Appointments */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Upcoming Appointments</CardTitle>
              <CardDescription>Your scheduled consultations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {loadingData ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : appointments.length > 0 ? (
                appointments.map((apt) => (
                  <div key={apt.id} className="flex items-start justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">Appointment</h4>
                        <Badge variant="secondary" className="text-xs capitalize">{apt.appointment_type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{apt.reason || "General consultation"}</p>
                      <p className="text-sm mt-2">
                        <Calendar className="h-3 w-3 inline mr-1" />
                        {new Date(apt.scheduled_at).toLocaleDateString()} at {new Date(apt.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    <Button size="sm" variant="outline">
                      {apt.appointment_type === "video" ? "Join Call" : "View Details"}
                    </Button>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No upcoming appointments</p>
                </div>
              )}
              <Link to="/patient/appointments/new">
                <Button className="w-full" variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule New Appointment
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Recent Health Records */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Recent Health Records</CardTitle>
              <CardDescription>Your latest medical documents</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {loadingData ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : records.length > 0 ? (
                records.map((record) => (
                  <div key={record.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <FileText className="h-4 w-4 text-primary" />
                        <h4 className="font-semibold">{record.title}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">{new Date(record.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="capitalize">{record.record_type.replace("_", " ")}</Badge>
                      <Button size="sm" variant="ghost">View</Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No health records yet</p>
                </div>
              )}
              <Link to="/patient/records">
                <Button className="w-full" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  View All Records
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Health Summary */}
        <Card className="mt-6 border-border">
          <CardHeader>
            <CardTitle>Health Summary</CardTitle>
            <CardDescription>Your vital statistics and health metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border-2 border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Blood Pressure</p>
                <p className="text-2xl font-bold text-primary">--/--</p>
                <p className="text-xs text-muted-foreground mt-1">No data</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl border-2 border-secondary/20">
                <p className="text-sm text-muted-foreground mb-1">Heart Rate</p>
                <p className="text-2xl font-bold text-secondary">-- bpm</p>
                <p className="text-xs text-muted-foreground mt-1">No data</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl border-2 border-accent/20">
                <p className="text-sm text-muted-foreground mb-1">Blood Sugar</p>
                <p className="text-2xl font-bold text-accent">-- mg/dL</p>
                <p className="text-xs text-muted-foreground mt-1">No data</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl border-2 border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">BMI</p>
                <p className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">--</p>
                <p className="text-xs text-muted-foreground mt-1">No data</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PatientDashboard;
