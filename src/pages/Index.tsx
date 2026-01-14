import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Video, Calendar, FileText, Shield, Activity, Users, Heart, 
  Stethoscope, Clock, MessageSquare, Pill, Star, ArrowRight,
  CheckCircle2, Lock, Smartphone
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: Video,
      title: "HD Video Consultations",
      description: "Crystal-clear video calls with your healthcare provider from the comfort of home",
      color: "primary"
    },
    {
      icon: FileText,
      title: "Digital Health Records",
      description: "Access your complete medical history, lab results, and imaging anytime",
      color: "secondary"
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "AI-powered appointment booking that works around your schedule",
      color: "accent"
    },
    {
      icon: Pill,
      title: "E-Prescriptions",
      description: "Digital prescriptions sent directly to your preferred pharmacy",
      color: "primary"
    },
    {
      icon: MessageSquare,
      title: "Secure Messaging",
      description: "Chat with your care team for quick questions and follow-ups",
      color: "secondary"
    },
    {
      icon: Heart,
      title: "Health Monitoring",
      description: "Track vitals, symptoms, and wellness metrics over time",
      color: "accent"
    }
  ];

  const stats = [
    { number: "50K+", label: "Patients Served" },
    { number: "500+", label: "Healthcare Providers" },
    { number: "99.9%", label: "Uptime" },
    { number: "4.9★", label: "User Rating" }
  ];

  const testimonials = [
    {
      quote: "HealthSphere X transformed how I manage my healthcare. Video consultations save me so much time!",
      author: "Sarah M.",
      role: "Patient"
    },
    {
      quote: "The platform is intuitive and my patients love the easy scheduling system.",
      author: "Dr. James Wilson",
      role: "Cardiologist"
    },
    {
      quote: "Finally, all my family's health records in one secure place. Game changer!",
      author: "Michael T.",
      role: "Patient"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-xl">
              <Activity className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">HealthSphere X</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted-foreground hover:text-primary transition-colors font-medium">Features</a>
            <a href="#how-it-works" className="text-muted-foreground hover:text-primary transition-colors font-medium">How It Works</a>
            <a href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors font-medium">Testimonials</a>
            <a href="#security" className="text-muted-foreground hover:text-primary transition-colors font-medium">Security</a>
          </div>
          <div className="flex gap-3">
            <Link to="/auth?tab=login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/auth?tab=signup">
              <Button className="shadow-lg">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge className="bg-gradient-to-r from-primary to-secondary text-primary-foreground border-0 text-sm px-6 py-2 shadow-lg">
              <Stethoscope className="h-4 w-4 mr-2" />
              Trusted by 50,000+ Patients
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
              Your Health,{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Reimagined
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Connect with top healthcare providers instantly. Access your complete health records securely. 
              Experience the future of modern healthcare.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link to="/auth?tab=signup&role=patient">
                <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all gap-2">
                  <Users className="h-5 w-5" />
                  Patient Portal
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/auth?tab=signup&role=doctor">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all gap-2 border-2">
                  <Stethoscope className="h-5 w-5" />
                  Provider Portal
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 max-w-3xl mx-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-primary">{stat.number}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gradient-to-b from-card/50 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Features</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Everything You Need</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive platform designed to make healthcare accessible, efficient, and personalized
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/30 group"
              >
                <div className={`bg-${feature.color}/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`h-7 w-7 text-${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">How It Works</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Get Started in Minutes</h2>
            <p className="text-lg text-muted-foreground">Simple steps to better healthcare</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Create Your Account", desc: "Sign up in seconds with just your email. Secure and private.", icon: Users },
              { step: "02", title: "Find Your Provider", desc: "Browse specialists or get matched based on your needs.", icon: Stethoscope },
              { step: "03", title: "Start Your Care", desc: "Book appointments, video calls, or send messages instantly.", icon: Heart }
            ].map((item, index) => (
              <div key={item.step} className="relative text-center group">
                <div className="bg-gradient-to-br from-primary to-secondary text-primary-foreground w-20 h-20 rounded-3xl flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                  <item.icon className="h-8 w-8" />
                </div>
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                  Step {item.step}
                </span>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
                {index < 2 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-gradient-to-b from-background to-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Testimonials</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Loved by Thousands</h2>
            <p className="text-lg text-muted-foreground">See what our users are saying</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-all">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Shield className="h-12 w-12 text-primary" />
              </div>
              <Badge variant="outline" className="mb-4">Security First</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Your Data is Safe</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Enterprise-grade security with HIPAA compliance ensures your health information is always protected
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Lock, title: "End-to-End Encryption", desc: "All data encrypted in transit and at rest" },
                { icon: CheckCircle2, title: "HIPAA Compliant", desc: "Meeting all healthcare privacy standards" },
                { icon: Smartphone, title: "Two-Factor Auth", desc: "Extra layer of account protection" }
              ].map((item, index) => (
                <div key={index} className="text-center p-6">
                  <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Healthcare?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join thousands of patients and providers already using HealthSphere X
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth?tab=signup&role=patient">
              <Button size="lg" className="shadow-xl text-lg px-10 py-6">
                Start Free Today
              </Button>
            </Link>
            <Link to="/auth?tab=login">
              <Button size="lg" variant="outline" className="text-lg px-10 py-6 border-2">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-xl">
                  <Activity className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-lg">HealthSphere X</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Modern healthcare platform connecting patients with providers seamlessly.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#security" className="hover:text-primary transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">HIPAA Notice</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 HealthSphere X. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Badge variant="outline" className="text-xs">HIPAA Compliant</Badge>
              <Badge variant="outline" className="text-xs">SOC 2 Certified</Badge>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
