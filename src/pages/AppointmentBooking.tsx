import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Activity, ArrowLeft, Calendar as CalendarIcon, Clock, Video, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AppointmentBooking = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [appointmentType, setAppointmentType] = useState<"video" | "in-person">("video");

  const availableTimes = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM",
    "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM"
  ];

  const doctors = [
    { id: 1, name: "Dr. Sarah Johnson", specialty: "Cardiology", avatar: "SJ" },
    { id: 2, name: "Dr. Michael Chen", specialty: "General Practice", avatar: "MC" },
    { id: 3, name: "Dr. Emily Davis", specialty: "Pediatrics", avatar: "ED" },
  ];

  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0].id);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTime) {
      toast({
        title: "Please select a time",
        description: "Choose an available time slot",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Appointment booked!",
      description: `Your ${appointmentType} appointment has been scheduled`,
    });
    
    setTimeout(() => {
      navigate("/patient/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">HealthSphere X</span>
          </div>
          <Link to="/patient/dashboard">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Book an Appointment</h1>
          <p className="text-muted-foreground">Schedule your consultation with a healthcare provider</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            {/* Appointment Type */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Appointment Type</CardTitle>
                <CardDescription>Choose how you'd like to meet</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setAppointmentType("video")}
                    className={`p-6 rounded-lg border-2 transition-all ${
                      appointmentType === "video"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Video className="h-8 w-8 text-primary mb-3 mx-auto" />
                    <h3 className="font-semibold text-center mb-1">Video Consultation</h3>
                    <p className="text-sm text-muted-foreground text-center">
                      Connect from anywhere
                    </p>
                  </button>
                  <button
                    onClick={() => setAppointmentType("in-person")}
                    className={`p-6 rounded-lg border-2 transition-all ${
                      appointmentType === "in-person"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <MapPin className="h-8 w-8 text-primary mb-3 mx-auto" />
                    <h3 className="font-semibold text-center mb-1">In-Person Visit</h3>
                    <p className="text-sm text-muted-foreground text-center">
                      Visit the clinic
                    </p>
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Select Doctor */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Select Healthcare Provider</CardTitle>
                <CardDescription>Choose your preferred doctor</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {doctors.map((doctor) => (
                  <button
                    key={doctor.id}
                    onClick={() => setSelectedDoctor(doctor.id)}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                      selectedDoctor === doctor.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                        {doctor.avatar}
                      </div>
                      <div>
                        <h4 className="font-semibold">{doctor.name}</h4>
                        <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Reason for Visit */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Reason for Visit</CardTitle>
                <CardDescription>Briefly describe your health concern</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea 
                  placeholder="Please describe your symptoms or reason for consultation..."
                  className="min-h-[120px]"
                />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Date Selection */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Select Date</CardTitle>
                <CardDescription>Choose your preferred date</CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border-border"
                  disabled={(date) => date < new Date()}
                />
              </CardContent>
            </Card>

            {/* Time Selection */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Select Time</CardTitle>
                <CardDescription>Available time slots</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {availableTimes.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`p-3 rounded-lg border-2 transition-all text-sm ${
                        selectedTime === time
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <Clock className="h-4 w-4 inline mr-1" />
                      {time}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Book Button */}
            <Button onClick={handleBooking} className="w-full" size="lg">
              <CalendarIcon className="h-4 w-4 mr-2" />
              Confirm Booking
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentBooking;
