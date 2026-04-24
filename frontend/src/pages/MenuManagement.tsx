import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Plus, 
  Edit2, 
  Save,
  UtensilsCrossed,
  Coffee,
  Sun,
  Moon,
  Loader2,
  Store
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useManagerMess } from '@/hooks/useManagerMess';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const mealTypes = [
  { key: 'breakfast', label: 'Breakfast', icon: Coffee, time: '7 AM - 10 AM' },
  { key: 'lunch', label: 'Lunch', icon: Sun, time: '12 PM - 3 PM' },
  { key: 'dinner', label: 'Dinner', icon: Moon, time: '7 PM - 10 PM' },
] as const;

interface DayMenuState {
  breakfast: string;
  lunch: string;
  dinner: string;
  isEditing: boolean;
  isSaving: boolean;
}

const MenuManagement = () => {
  const navigate = useNavigate();
  const { mess, menus, isLoading, updateMenu } = useManagerMess();
  const [selectedDay, setSelectedDay] = useState(new Date().getDay());
  const [dayMenus, setDayMenus] = useState<Record<number, DayMenuState>>({});

  // Initialize dayMenus from database menus
  useEffect(() => {
    const initialMenus: Record<number, DayMenuState> = {};
    for (let i = 0; i < 7; i++) {
      const dbMenu = menus.find(m => m.dayOfWeek === i);
      initialMenus[i] = {
        breakfast: dbMenu?.breakfast || '',
        lunch: dbMenu?.lunch || '',
        dinner: dbMenu?.dinner || '',
        isEditing: false,
        isSaving: false,
      };
    }
    setDayMenus(initialMenus);
  }, [menus]);

  const handleEdit = (day: number) => {
    setDayMenus(prev => ({
      ...prev,
      [day]: { ...prev[day], isEditing: true },
    }));
  };

  const handleSave = async (day: number) => {
    setDayMenus(prev => ({
      ...prev,
      [day]: { ...prev[day], isSaving: true },
    }));

    const dayMenu = dayMenus[day];
    const success = await updateMenu(day, {
      breakfast: dayMenu.breakfast || undefined,
      lunch: dayMenu.lunch || undefined,
      dinner: dayMenu.dinner || undefined,
    });

    if (success) {
      toast.success(`Menu for ${days[day]} saved!`);
      setDayMenus(prev => ({
        ...prev,
        [day]: { ...prev[day], isEditing: false, isSaving: false },
      }));
    } else {
      toast.error('Failed to save menu');
      setDayMenus(prev => ({
        ...prev,
        [day]: { ...prev[day], isSaving: false },
      }));
    }
  };

  const handleInputChange = (day: number, mealType: 'breakfast' | 'lunch' | 'dinner', value: string) => {
    setDayMenus(prev => ({
      ...prev,
      [day]: { ...prev[day], [mealType]: value },
    }));
  };

  const currentDayMenu = dayMenus[selectedDay] || { breakfast: '', lunch: '', dinner: '', isEditing: false, isSaving: false };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="space-y-6 pb-20 lg:pb-0">
          <Skeleton className="h-10 w-48" />
          <div className="flex gap-2 overflow-x-auto pb-2">
            {days.map((_, i) => (
              <Skeleton key={i} className="h-10 w-24" />
            ))}
          </div>
          {[1, 2, 3].map(i => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      </DashboardLayout>
    );
  }

  if (!mess) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
          <div className="p-6 rounded-full bg-primary/10">
            <Store className="h-16 w-16 text-primary" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">No Mess Found</h1>
            <p className="text-muted-foreground max-w-md">
              Please create your mess first before managing menus.
            </p>
          </div>
          <Button 
            onClick={() => navigate('/dashboard')}
            className="gradient-primary text-primary-foreground"
          >
            Go to Dashboard
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-20 lg:pb-0">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Menu Management</h1>
            <p className="text-muted-foreground">Manage your weekly menu for {mess.name}</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Badge variant="outline">
              Breakfast: ₹{mess.breakfastPrice}
            </Badge>
            <Badge variant="outline">
              Lunch: ₹{mess.lunchPrice}
            </Badge>
            <Badge variant="outline">
              Dinner: ₹{mess.dinnerPrice}
            </Badge>
          </div>
        </div>

        {/* Day Selector */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {days.map((day, index) => (
            <Button
              key={day}
              variant={selectedDay === index ? 'default' : 'outline'}
              onClick={() => setSelectedDay(index)}
              className={cn(
                "min-w-[100px]",
                selectedDay === index && 'gradient-primary text-primary-foreground'
              )}
            >
              {day.slice(0, 3)}
            </Button>
          ))}
        </div>

        {/* Current Day Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">{days[selectedDay]}'s Menu</h2>
          {currentDayMenu.isEditing ? (
            <Button 
              onClick={() => handleSave(selectedDay)}
              disabled={currentDayMenu.isSaving}
              className="gradient-primary text-primary-foreground gap-2"
            >
              {currentDayMenu.isSaving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Save Menu
            </Button>
          ) : (
            <Button 
              onClick={() => handleEdit(selectedDay)}
              variant="outline"
              className="gap-2"
            >
              <Edit2 className="h-4 w-4" />
              Edit Menu
            </Button>
          )}
        </div>

        {/* Menu Sections */}
        <div className="grid gap-6">
          {mealTypes.map(({ key, label, icon: Icon, time }) => (
            <Card key={key} className="shadow-soft">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-secondary">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{label}</CardTitle>
                      <CardDescription>{time}</CardDescription>
                    </div>
                  </div>
                  <Badge variant="outline">
                    ₹{mess[`${key}Price` as 'breakfastPrice' | 'lunchPrice' | 'dinnerPrice']}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {currentDayMenu.isEditing ? (
                  <div className="space-y-2">
                    <Input
                      placeholder={`Enter ${label.toLowerCase()} menu items (e.g., Poha + Tea, Bread Butter)`}
                      value={currentDayMenu[key]}
                      onChange={(e) => handleInputChange(selectedDay, key, e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">
                      Separate multiple items with commas
                    </p>
                  </div>
                ) : (
                  <div className="p-4 rounded-lg bg-secondary/30">
                    {currentDayMenu[key] ? (
                      <div className="flex items-center gap-3">
                        <UtensilsCrossed className="h-4 w-4 text-muted-foreground" />
                        <p className="font-medium">{currentDayMenu[key]}</p>
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-center py-2">
                        No menu added for {label.toLowerCase()}
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Add for All Days */}
        <Card className="shadow-soft border-dashed">
          <CardContent className="p-6">
            <div className="text-center">
              <Plus className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="font-medium">Quick Tip</p>
              <p className="text-sm text-muted-foreground">
                Click "Edit Menu" to update menu items for each day. Changes are saved to the database and visible to customers.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default MenuManagement;
