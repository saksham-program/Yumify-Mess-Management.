import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/contexts/AuthContext';
import { useManagerMess } from '@/hooks/useManagerMess';
import {
  Store,
  MapPin,
  Clock,
  IndianRupee,
  TrendingUp,
  ShoppingBag,
  Wallet,
  Calendar,
  ArrowUpRight,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

/* ================= SAMPLE DATA ================= */

const revenueData = [
  { name: 'Mon', revenue: 4200, orders: 42 },
  { name: 'Tue', revenue: 3800, orders: 38 },
  { name: 'Wed', revenue: 5100, orders: 51 },
  { name: 'Thu', revenue: 4600, orders: 46 },
  { name: 'Fri', revenue: 5800, orders: 58 },
  { name: 'Sat', revenue: 6200, orders: 62 },
  { name: 'Sun', revenue: 4500, orders: 45 },
];

const Dashboard = () => {
  const { user } = useAuth();
  const { mess, isLoading } = useManagerMess();

  /* ================= LOADING ================= */

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-56" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-[300px] rounded-xl" />
        </div>
      </DashboardLayout>
    );
  }

  /* ================= NO MESS ================= */

  if (!mess) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
          <Store className="h-14 w-14 text-primary" />
          <h1 className="text-2xl font-semibold">Welcome, {user?.name}</h1>
          <p className="text-muted-foreground max-w-md text-sm">
            Your mess is not linked yet. Please contact admin or assign a mess to your account.
          </p>
        </div>
      </DashboardLayout>
    );
  }

  /* ================= STATS ================= */

  const stats = [
    { title: 'Total Orders', value: '—', icon: ShoppingBag },
    { title: "Today's Orders", value: '—', icon: Calendar },
    { title: 'Revenue (Today)', value: '—', icon: Wallet },
    { title: 'Mess Rating', value: mess.rating?.toFixed(1) || '4.0', icon: TrendingUp },
  ];

  /* ================= UI ================= */

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-20 lg:pb-0">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Overview of your mess performance
          </p>
        </div>

        {/* Mess Profile */}
        <Card className="rounded-xl">
          <CardContent className="p-5">
            <div className="flex flex-col md:flex-row gap-5">
              <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <Store className="h-7 w-7 text-primary" />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold">{mess.name}</h2>
                  <Badge className="bg-success text-xs px-2 py-0.5">Active</Badge>
                </div>

                <div className="flex flex-wrap gap-5 text-sm text-muted-foreground mt-2">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {mess.city}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {mess.openingTime} – {mess.closingTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <IndianRupee className="h-4 w-4" />
                    ₹{mess.breakfastPrice} – ₹{mess.dinnerPrice}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.title} className="rounded-xl">
              <CardContent className="p-5">
                <div className="flex justify-between">
                  <div className="p-2 bg-secondary rounded-md">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                </div>

                <div className="mt-4">
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground mt-1">
                    {stat.title}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="rounded-xl">
            <CardHeader>
              <CardTitle className="text-base">Revenue Overview</CardTitle>
              <CardDescription className="text-sm">
                Sample weekly data
              </CardDescription>
            </CardHeader>
            <CardContent className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(152, 69%, 35%)"
                    fill="hsl(152, 69%, 35%)"
                    fillOpacity={0.85}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="rounded-xl">
            <CardHeader>
              <CardTitle className="text-base">Daily Orders</CardTitle>
              <CardDescription className="text-sm">
                Sample weekly data
              </CardDescription>
            </CardHeader>
            <CardContent className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="orders" fill="hsl(152, 69%, 35%)" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
