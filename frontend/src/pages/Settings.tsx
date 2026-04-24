import { useState } from "react";
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useTheme } from '@/contexts/ThemeContext';
import { 
  Bell, 
  Moon, 
  Globe, 
  Shield,
  CreditCard,
  HelpCircle,
  FileText,
  ChevronRight,
  Building,
  Clock,
  MapPin
} from 'lucide-react';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();

  const settingsSections = [
    {
      title: 'Mess Details',
      items: [
        { icon: Building, label: 'Business Name', value: 'Shree Krishna Mess' },
        { icon: MapPin, label: 'Address', value: '123 Main Street, City' },
        { icon: Clock, label: 'Operating Hours', value: '7 AM - 10 PM' },
      ],
    },
    {
      title: 'Notifications',
      items: [
        { icon: Bell, label: 'Push Notifications', toggle: true, defaultChecked: true },
        { icon: Bell, label: 'Email Notifications', toggle: true, defaultChecked: true },
        { icon: Bell, label: 'SMS Alerts', toggle: true, defaultChecked: false },
      ],
    },
    {
      title: 'Payments',
      items: [
        { icon: CreditCard, label: 'Payment Methods', link: true },
        { icon: CreditCard, label: 'Bank Account', link: true },
        { icon: FileText, label: 'GST Details', link: true },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help Center', link: true },
        { icon: FileText, label: 'Terms of Service', link: true },
        { icon: Shield, label: 'Privacy Policy', link: true },
      ],
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-20 lg:pb-0 max-w-3xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Manage your mess settings and preferences</p>
        </div>

        {/* Appearance */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-lg">Appearance</CardTitle>
            <CardDescription>Customize the look and feel</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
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
          </CardContent>
        </Card>

        {/* Settings Sections */}
        {settingsSections.map((section) => (
          <Card key={section.title} className="shadow-soft">
            <CardHeader>
              <CardTitle className="text-lg">{section.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              {section.items.map((item, index) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between py-3 px-2 -mx-2 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-secondary">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium">{item.label}</p>
                        {item.value && (
                          <p className="text-sm text-muted-foreground">{item.value}</p>
                        )}
                      </div>
                    </div>
                    {item.toggle !== undefined ? (
                      <Switch defaultChecked={item.defaultChecked} />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                  {index < section.items.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>
        ))}

        {/* Danger Zone */}
        <Card className="shadow-soft border-destructive/30">
          <CardHeader>
            <CardTitle className="text-lg text-destructive">Danger Zone</CardTitle>
            <CardDescription>Irreversible actions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Delete Account</p>
                <p className="text-sm text-muted-foreground">Permanently delete your mess account</p>
              </div>
              <Button variant="outline" className="text-destructive border-destructive/30 hover:bg-destructive/10">
                Delete
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
