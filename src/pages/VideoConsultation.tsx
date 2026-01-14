import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Video,
  ArrowLeft,
  Mic,
  MicOff,
  VideoOff,
  Phone,
  MessageSquare,
  Share2,
  Settings,
  Calendar,
  Clock,
  User,
  Star
} from "lucide-react";
import ProfileDropdown from "@/components/ProfileDropdown";

const VideoConsultation = () => {
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [inCall, setInCall] = useState(false);

  const upcomingConsultations = [
    {
      id: 1,
      doctor: "Dr. Sarah Chen",
      specialty: "Primary Care",
      date: "Today",
      time: "3:00 PM",
      status: "ready",
      rating: 4.9
    },
    {
      id: 2,
      doctor: "Dr. James Wilson",
      specialty: "Cardiology",
      date: "Tomorrow",
      time: "10:30 AM",
      status: "scheduled",
      rating: 4.8
    },
    {
      id: 3,
      doctor: "Dr. Emily Park",
      specialty: "Dermatology",
      date: "Jan 25",
      time: "2:00 PM",
      status: "scheduled",
      rating: 4.7
    }
  ];

  const pastConsultations = [
    {
      id: 4,
      doctor: "Dr. Michael Ross",
      specialty: "Orthopedics",
      date: "Jan 10, 2024",
      duration: "25 min",
      notes: "Follow-up recommended in 2 weeks"
    },
    {
      id: 5,
      doctor: "Dr. Sarah Chen",
      specialty: "Primary Care",
      date: "Dec 28, 2023",
      duration: "15 min",
      notes: "Prescription renewed"
    }
  ];

  if (inCall) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        {/* Video Call Interface */}
        <div className="flex-1 relative bg-gradient-to-br from-muted to-background">
          {/* Main Video */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Avatar className="w-32 h-32 mb-4 mx-auto">
                <AvatarFallback className="bg-primary text-primary-foreground text-4xl">SC</AvatarFallback>
              </Avatar>
              <h2 className="text-2xl font-bold text-foreground">Dr. Sarah Chen</h2>
              <p className="text-muted-foreground">Connecting...</p>
            </div>
          </div>

          {/* Self View */}
          <div className="absolute bottom-24 right-4 w-40 h-28 bg-card rounded-xl border border-border overflow-hidden shadow-lg">
            <div className="w-full h-full flex items-center justify-center bg-muted">
              {isVideoOff ? (
                <VideoOff className="h-8 w-8 text-muted-foreground" />
              ) : (
                <User className="h-8 w-8 text-muted-foreground" />
              )}
            </div>
          </div>

          {/* Call Info */}
          <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm px-4 py-2 rounded-xl">
            <p className="text-sm text-muted-foreground">Video Consultation</p>
            <p className="text-foreground font-medium">00:00</p>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-card border-t border-border p-4">
          <div className="flex items-center justify-center gap-4">
            <Button
              variant={isMuted ? "destructive" : "outline"}
              size="icon"
              className="w-14 h-14 rounded-full"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
            </Button>
            <Button
              variant={isVideoOff ? "destructive" : "outline"}
              size="icon"
              className="w-14 h-14 rounded-full"
              onClick={() => setIsVideoOff(!isVideoOff)}
            >
              {isVideoOff ? <VideoOff className="h-6 w-6" /> : <Video className="h-6 w-6" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="w-14 h-14 rounded-full"
            >
              <MessageSquare className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="w-14 h-14 rounded-full"
            >
              <Share2 className="h-6 w-6" />
            </Button>
            <Button
              variant="destructive"
              size="icon"
              className="w-14 h-14 rounded-full"
              onClick={() => setInCall(false)}
            >
              <Phone className="h-6 w-6 rotate-[135deg]" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/patient/dashboard")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <Video className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Video Consultation</span>
            </div>
          </div>
          <ProfileDropdown userName="John Doe" userEmail="john@example.com" userRole="patient" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Quick Start */}
        <Card className="mb-8 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Ready for Your Consultation?</h2>
                <p className="text-muted-foreground">Your next appointment with Dr. Sarah Chen is ready to start.</p>
              </div>
              <Button
                size="lg"
                className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => setInCall(true)}
              >
                <Video className="h-5 w-5" />
                Join Now
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Consultations */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Upcoming Consultations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {upcomingConsultations.map((consultation) => (
              <Card key={consultation.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-primary-foreground">
                        {consultation.doctor.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-foreground">{consultation.doctor}</h3>
                      <p className="text-sm text-muted-foreground">{consultation.specialty}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="h-3 w-3 fill-secondary text-secondary" />
                        <span className="text-sm text-foreground">{consultation.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {consultation.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {consultation.time}
                    </span>
                  </div>
                  {consultation.status === "ready" ? (
                    <Button className="w-full gap-2 bg-primary hover:bg-primary/90" onClick={() => setInCall(true)}>
                      <Video className="h-4 w-4" />
                      Join Consultation
                    </Button>
                  ) : (
                    <Button variant="outline" className="w-full gap-2">
                      <Settings className="h-4 w-4" />
                      Prepare
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Past Consultations */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Past Consultations</h2>
          <div className="space-y-4">
            {pastConsultations.map((consultation) => (
              <Card key={consultation.id} className="bg-muted/30">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-muted text-muted-foreground">
                          {consultation.doctor.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-medium text-foreground">{consultation.doctor}</h3>
                        <p className="text-sm text-muted-foreground">{consultation.specialty}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-foreground">{consultation.date}</p>
                      <p className="text-sm text-muted-foreground">{consultation.duration}</p>
                    </div>
                  </div>
                  <div className="mt-3 p-3 bg-background rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">Notes:</span> {consultation.notes}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default VideoConsultation;
