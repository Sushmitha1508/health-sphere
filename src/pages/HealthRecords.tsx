import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, 
  Search, 
  Download, 
  Eye, 
  ArrowLeft,
  Calendar,
  User,
  Activity,
  Pill,
  TestTube,
  Heart,
  Filter
} from "lucide-react";
import ProfileDropdown from "@/components/ProfileDropdown";

const HealthRecords = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const records = [
    { id: 1, type: "Lab Results", title: "Complete Blood Count", date: "2024-01-15", doctor: "Dr. Sarah Chen", status: "Normal", category: "labs" },
    { id: 2, type: "Imaging", title: "Chest X-Ray", date: "2024-01-10", doctor: "Dr. Michael Ross", status: "Clear", category: "imaging" },
    { id: 3, type: "Prescription", title: "Medication Refill", date: "2024-01-08", doctor: "Dr. Sarah Chen", status: "Active", category: "prescriptions" },
    { id: 4, type: "Visit Summary", title: "Annual Physical", date: "2024-01-05", doctor: "Dr. Sarah Chen", status: "Complete", category: "visits" },
    { id: 5, type: "Lab Results", title: "Lipid Panel", date: "2023-12-20", doctor: "Dr. James Wilson", status: "Review", category: "labs" },
    { id: 6, type: "Immunization", title: "Flu Vaccine", date: "2023-11-15", doctor: "Dr. Emily Park", status: "Complete", category: "immunizations" },
  ];

  const vitals = [
    { label: "Blood Pressure", value: "120/80", unit: "mmHg", icon: Heart, trend: "stable" },
    { label: "Heart Rate", value: "72", unit: "bpm", icon: Activity, trend: "stable" },
    { label: "Temperature", value: "98.6", unit: "°F", icon: Activity, trend: "stable" },
    { label: "Weight", value: "165", unit: "lbs", icon: User, trend: "down" },
  ];

  const filteredRecords = records.filter(record => 
    record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "normal": case "clear": case "complete": case "active":
        return "bg-primary/20 text-primary";
      case "review":
        return "bg-secondary/20 text-secondary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "labs": return TestTube;
      case "imaging": return Eye;
      case "prescriptions": return Pill;
      case "visits": return Calendar;
      default: return FileText;
    }
  };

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
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                <FileText className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Health Records</span>
            </div>
          </div>
          <ProfileDropdown userName="John Doe" userEmail="john@example.com" userRole="patient" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Current Vitals */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Current Vitals</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {vitals.map((vital, index) => (
              <Card key={index} className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <vital.icon className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">{vital.label}</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{vital.value}</p>
                  <p className="text-xs text-muted-foreground">{vital.unit}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search records..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filters
          </Button>
        </div>

        {/* Records Tabs */}
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="all">All Records</TabsTrigger>
            <TabsTrigger value="labs">Lab Results</TabsTrigger>
            <TabsTrigger value="imaging">Imaging</TabsTrigger>
            <TabsTrigger value="visits">Visits</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {filteredRecords.map((record) => {
              const CategoryIcon = getCategoryIcon(record.category);
              return (
                <Card key={record.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center">
                          <CategoryIcon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{record.title}</h3>
                          <p className="text-sm text-muted-foreground">{record.type} • {record.doctor}</p>
                          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                            <Calendar className="h-3 w-3" />
                            {record.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={getStatusColor(record.status)}>{record.status}</Badge>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>

          <TabsContent value="labs">
            {filteredRecords.filter(r => r.category === "labs").map((record) => (
              <Card key={record.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center">
                        <TestTube className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{record.title}</h3>
                        <p className="text-sm text-muted-foreground">{record.doctor} • {record.date}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(record.status)}>{record.status}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="imaging">
            {filteredRecords.filter(r => r.category === "imaging").map((record) => (
              <Card key={record.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-xl flex items-center justify-center">
                        <Eye className="h-6 w-6 text-secondary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{record.title}</h3>
                        <p className="text-sm text-muted-foreground">{record.doctor} • {record.date}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(record.status)}>{record.status}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="visits">
            {filteredRecords.filter(r => r.category === "visits").map((record) => (
              <Card key={record.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-primary/20 rounded-xl flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{record.title}</h3>
                        <p className="text-sm text-muted-foreground">{record.doctor} • {record.date}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(record.status)}>{record.status}</Badge>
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

export default HealthRecords;
