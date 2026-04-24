import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useAppData } from '@/contexts/AppDataContext';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Bell, 
  Moon, 
  Shield,
  LogOut,
  ChevronRight,
  Camera,
  Megaphone,
  Gift,
  Calendar,
  Plus,
  BellDot
} from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

const typeConfig = {
  announcement: { icon: Megaphone, color: 'bg-primary/10 text-primary', label: 'Announcement' },
  menu_update: { icon: Plus, color: 'bg-success/10 text-success', label: 'Menu Update' },
  offer: { icon: Gift, color: 'bg-accent/10 text-accent', label: 'Special Offer' },
  holiday: { icon: Calendar, color: 'bg-muted text-muted-foreground', label: 'Holiday' },
};

const Profile = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { communityPosts, unreadNotifications, markNotificationsRead } = useAppData();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    toast.success('Logged out successfully');
  };

  const handleNotificationsClick = () => {
    setShowNotifications(!showNotifications);
    if (!showNotifications) {
      markNotificationsRead();
    }
  };

  const settingsItems = [
    { icon: Shield, label: 'Privacy & Security', description: 'Password, 2FA, and privacy settings' },
    { icon: MapPin, label: 'Saved Addresses', description: 'Manage your delivery addresses' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-20 lg:pb-0 max-w-2xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Profile</h1>
          <p className="text-muted-foreground">Manage your account settings</p>
        </div>

        {/* Profile Card */}
        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="relative">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="icon"
                  className="absolute bottom-0 right-0 h-8 w-8 rounded-full gradient-primary text-primary-foreground"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
              <div className="text-center sm:text-left flex-1">
                <h2 className="text-xl font-bold">{user?.name || 'User'}</h2>
                <p className="text-muted-foreground">{user?.email || 'user@example.com'}</p>
                <div className="mt-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    {user?.role === 'mess_manager' ? 'Mess Manager' : 'Customer'}
                  </span>
                </div>
              </div>
              <Button variant="outline">Edit Profile</Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications Section */}
        <Card className="shadow-soft">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CardTitle className="text-lg">Notifications</CardTitle>
                {unreadNotifications > 0 && (
                  <Badge className="bg-destructive text-destructive-foreground">
                    {unreadNotifications} new
                  </Badge>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleNotificationsClick}
                className="relative"
              >
                {unreadNotifications > 0 ? (
                  <BellDot className="h-5 w-5 text-primary" />
                ) : (
                  <Bell className="h-5 w-5" />
                )}
              </Button>
            </div>
            <CardDescription>Updates from nearby messes</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className={cn("transition-all duration-300", showNotifications ? "h-80" : "h-40")}>
              <div className="space-y-3">
                {communityPosts.slice(0, showNotifications ? undefined : 3).map((post) => {
                  const config = typeConfig[post.type];
                  return (
                    <div 
                      key={post.id}
                      className={cn(
                        "p-3 rounded-lg border transition-colors cursor-pointer hover:bg-secondary/50",
                        !post.isRead && "bg-primary/5 border-primary/20"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                            {post.messAvatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-medium text-sm">{post.messName}</span>
                            <Badge className={cn("text-xs", config.color)}>
                              {config.label}
                            </Badge>
                          </div>
                          <p className="font-medium text-sm mt-1">{post.title}</p>
                          <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                            {post.content}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">{post.date}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
            {!showNotifications && communityPosts.length > 3 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleNotificationsClick}
                className="w-full mt-2 text-primary"
              >
                View all {communityPosts.length} notifications
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Personal Info */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-lg">Personal Information</CardTitle>
            <CardDescription>Update your personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue={user?.name} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue={user?.email} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+91 98765 43210" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" placeholder="Enter your city" />
              </div>
            </div>
            <Button className="gradient-primary text-primary-foreground">
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-lg">Preferences</CardTitle>
            <CardDescription>Customize your experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-secondary">
                  <Moon className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium">Dark Mode</p>
                  <p className="text-sm text-muted-foreground">Toggle dark theme</p>
                </div>
              </div>
              <Switch 
                checked={theme === 'dark'} 
                onCheckedChange={toggleTheme}
              />
            </div>

            <Separator />

            {settingsItems.map((item) => (
              <div 
                key={item.label}
                className="flex items-center justify-between py-2 cursor-pointer hover:bg-secondary/50 -mx-4 px-4 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-secondary">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Logout */}
        <Button
          variant="outline"
          onClick={handleLogout}
          className="w-full text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/30"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
