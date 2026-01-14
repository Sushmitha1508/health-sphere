import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Pill,
  ArrowLeft,
  Clock,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Calendar,
  User,
  Plus,
  Bell
} from "lucide-react";
import ProfileDropdown from "@/components/ProfileDropdown";

const Prescriptions = () => {
  const navigate = useNavigate();

  const activePrescriptions = [
    {
      id: 1,
      name: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      refillsLeft: 3,
      nextRefill: "2024-02-15",
      prescribedBy: "Dr. Sarah Chen",
      startDate: "2024-01-01",
      pillsRemaining: 18,
      totalPills: 30,
      instructions: "Take in the morning with food"
    },
    {
      id: 2,
      name: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      refillsLeft: 5,
      nextRefill: "2024-02-20",
      prescribedBy: "Dr. James Wilson",
      startDate: "2023-11-15",
      pillsRemaining: 45,
      totalPills: 60,
      instructions: "Take with meals"
    },
    {
      id: 3,
      name: "Atorvastatin",
      dosage: "20mg",
      frequency: "Once daily",
      refillsLeft: 2,
      nextRefill: "2024-02-10",
      prescribedBy: "Dr. Sarah Chen",
      startDate: "2023-12-01",
      pillsRemaining: 8,
      totalPills: 30,
      instructions: "Take at bedtime"
    }
  ];

  const pastPrescriptions = [
    {
      id: 4,
      name: "Amoxicillin",
      dosage: "500mg",
      frequency: "Three times daily",
      completedDate: "2023-12-15",
      prescribedBy: "Dr. Emily Park",
      reason: "Bacterial infection"
    },
    {
      id: 5,
      name: "Prednisone",
      dosage: "10mg",
      frequency: "Once daily",
      completedDate: "2023-11-01",
      prescribedBy: "Dr. Michael Ross",
      reason: "Inflammation"
    }
  ];

  const reminders = [
    { time: "8:00 AM", medication: "Lisinopril 10mg", status: "taken" },
    { time: "8:00 AM", medication: "Metformin 500mg", status: "taken" },
    { time: "6:00 PM", medication: "Metformin 500mg", status: "upcoming" },
    { time: "10:00 PM", medication: "Atorvastatin 20mg", status: "upcoming" }
  ];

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
                <Pill className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Prescriptions</span>
            </div>
          </div>
          <ProfileDropdown userName="John Doe" userEmail="john@example.com" userRole="patient" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Today's Reminders */}
        <Card className="mb-8 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Bell className="h-5 w-5 text-primary" />
              Today's Medication Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {reminders.map((reminder, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-xl border ${
                    reminder.status === "taken"
                      ? "bg-primary/10 border-primary/30"
                      : "bg-card border-border"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">{reminder.time}</span>
                    {reminder.status === "taken" ? (
                      <CheckCircle className="h-4 w-4 text-primary" />
                    ) : (
                      <Clock className="h-4 w-4 text-secondary" />
                    )}
                  </div>
                  <p className="font-medium text-foreground">{reminder.medication}</p>
                  <Badge
                    className={
                      reminder.status === "taken"
                        ? "bg-primary/20 text-primary mt-2"
                        : "bg-secondary/20 text-secondary-foreground mt-2"
                    }
                  >
                    {reminder.status === "taken" ? "Taken" : "Upcoming"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Prescriptions Tabs */}
        <Tabs defaultValue="active" className="space-y-6">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="active">Active Prescriptions</TabsTrigger>
            <TabsTrigger value="past">Past Prescriptions</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            {activePrescriptions.map((prescription) => (
              <Card key={prescription.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center">
                        <Pill className="h-7 w-7 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{prescription.name}</h3>
                        <p className="text-foreground font-medium">{prescription.dosage} - {prescription.frequency}</p>
                        <p className="text-sm text-muted-foreground mt-1">{prescription.instructions}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {prescription.prescribedBy}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Since {prescription.startDate}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Pills Remaining</p>
                        <div className="flex items-center gap-2">
                          <Progress
                            value={(prescription.pillsRemaining / prescription.totalPills) * 100}
                            className="w-24 h-2"
                          />
                          <span className="text-sm font-medium text-foreground">
                            {prescription.pillsRemaining}/{prescription.totalPills}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-primary/20 text-primary">
                          {prescription.refillsLeft} refills left
                        </Badge>
                        <Button size="sm" className="gap-1 bg-primary hover:bg-primary/90">
                          <RefreshCw className="h-3 w-3" />
                          Request Refill
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="past" className="space-y-4">
            {pastPrescriptions.map((prescription) => (
              <Card key={prescription.id} className="bg-muted/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center">
                        <Pill className="h-7 w-7 text-muted-foreground" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{prescription.name}</h3>
                        <p className="text-foreground">{prescription.dosage} - {prescription.frequency}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          For: {prescription.reason}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {prescription.prescribedBy}
                          </span>
                          <span className="flex items-center gap-1">
                            <CheckCircle className="h-3 w-3" />
                            Completed {prescription.completedDate}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-muted-foreground">Completed</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Prescriptions;
