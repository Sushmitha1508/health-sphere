import { User, Settings, LogOut, FileText, CreditCard, Calendar, MessageSquare, Video, Pill } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";

interface ProfileDropdownProps {
  userName: string;
  userEmail: string;
  userRole: "patient" | "doctor";
  avatarUrl?: string;
}

const ProfileDropdown = ({ userName, userEmail, userRole, avatarUrl }: ProfileDropdownProps) => {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  
  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const patientLinks = [
    { icon: FileText, label: "Health Records", href: "/patient/records" },
    { icon: Pill, label: "Prescriptions", href: "/patient/prescriptions" },
    { icon: Calendar, label: "Appointments", href: "/patient/appointments/new" },
    { icon: Video, label: "Video Consultation", href: "/patient/consultation" },
    { icon: MessageSquare, label: "Messages", href: "/patient/messages" },
  ];

  const doctorLinks = [
    { icon: FileText, label: "Patient Records", href: "/doctor/patients" },
    { icon: Calendar, label: "Schedule", href: "/doctor/schedule" },
    { icon: Video, label: "Consultations", href: "/doctor/consultations" },
    { icon: MessageSquare, label: "Messages", href: "/doctor/messages" },
  ];

  const links = userRole === "patient" ? patientLinks : doctorLinks;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full ring-2 ring-primary/20 hover:ring-primary/40 transition-all">
          <Avatar className="h-10 w-10">
            {avatarUrl && <AvatarImage src={avatarUrl} alt={userName} />}
            <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-primary-foreground font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72" sideOffset={8}>
        <DropdownMenuLabel className="font-normal">
          <div className="flex items-center gap-3 p-2">
            <Avatar className="h-12 w-12">
              {avatarUrl && <AvatarImage src={avatarUrl} alt={userName} />}
              <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-primary-foreground font-semibold text-lg">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-semibold leading-none">{userName}</p>
              <p className="text-xs leading-none text-muted-foreground">{userEmail}</p>
              <Badge variant="secondary" className="w-fit mt-1 text-xs capitalize">
                {userRole}
              </Badge>
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-xs text-muted-foreground font-medium px-2">
            Quick Access
          </DropdownMenuLabel>
          {links.slice(0, 3).map((link) => (
            <Link key={link.href} to={link.href}>
              <DropdownMenuItem className="cursor-pointer">
                <link.icon className="mr-3 h-4 w-4 text-muted-foreground" />
                <span>{link.label}</span>
              </DropdownMenuItem>
            </Link>
          ))}
        </DropdownMenuGroup>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-xs text-muted-foreground font-medium px-2">
            Account
          </DropdownMenuLabel>
          <DropdownMenuItem className="cursor-pointer">
            <User className="mr-3 h-4 w-4 text-muted-foreground" />
            <span>Profile Settings</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer">
            <CreditCard className="mr-3 h-4 w-4 text-muted-foreground" />
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer">
            <Settings className="mr-3 h-4 w-4 text-muted-foreground" />
            <span>Preferences</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuItem 
          className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
          onClick={handleSignOut}
        >
          <LogOut className="mr-3 h-4 w-4" />
          <span>Sign Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ProfileDropdown;
