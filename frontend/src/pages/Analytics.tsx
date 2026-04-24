import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Users,
  IndianRupee,
  Calendar,
  Utensils,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Target,
  Zap,
  Activity,
  PieChart as PieIcon
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  LineChart, 
  Line,
  RadialBarChart,
  RadialBar,
  ComposedChart
} from 'recharts';

const monthlyData = [
  { month: 'Jul', revenue: 45000, orders: 520, customers: 180, profit: 12000 },
  { month: 'Aug', revenue: 52000, orders: 580, customers: 210, profit: 15000 },
  { month: 'Sep', revenue: 48000, orders: 540, customers: 195, profit: 13500 },
  { month: 'Oct', revenue: 61000, orders: 680, customers: 245, profit: 18000 },
  { month: 'Nov', revenue: 55000, orders: 620, customers: 225, profit: 16000 },
  { month: 'Dec', revenue: 72000, orders: 780, customers: 290, profit: 22000 },
];

const mealDistribution = [
  { name: 'Breakfast', value: 25, fill: 'hsl(142, 76%, 36%)' },
  { name: 'Lunch', value: 45, fill: 'hsl(157, 72%, 47%)' },
  { name: 'Dinner', value: 30, fill: 'hsl(145, 60%, 60%)' },
];

const weeklyComparison = [
  { day: 'Mon', thisWeek: 42, lastWeek: 38, growth: 10.5 },
  { day: 'Tue', thisWeek: 38, lastWeek: 42, growth: -9.5 },
  { day: 'Wed', thisWeek: 51, lastWeek: 45, growth: 13.3 },
  { day: 'Thu', thisWeek: 46, lastWeek: 48, growth: -4.2 },
  { day: 'Fri', thisWeek: 58, lastWeek: 52, growth: 11.5 },
  { day: 'Sat', thisWeek: 62, lastWeek: 58, growth: 6.9 },
  { day: 'Sun', thisWeek: 45, lastWeek: 40, growth: 12.5 },
];

const hourlyData = [
  { hour: '6AM', orders: 12, revenue: 840 },
  { hour: '8AM', orders: 45, revenue: 3150 },
  { hour: '10AM', orders: 28, revenue: 1960 },
  { hour: '12PM', orders: 85, revenue: 5950 },
  { hour: '2PM', orders: 62, revenue: 4340 },
  { hour: '4PM', orders: 35, revenue: 2450 },
  { hour: '6PM', orders: 78, revenue: 5460 },
  { hour: '8PM', orders: 92, revenue: 6440 },
  { hour: '10PM', orders: 25, revenue: 1750 },
];

const topMeals = [
  { name: 'Paneer Butter Masala', orders: 156, growth: 12, revenue: 15600 },
  { name: 'Dal Rice Combo', orders: 134, growth: 8, revenue: 8040 },
  { name: 'Gujarati Thali', orders: 98, growth: -3, revenue: 14700 },
  { name: 'Masala Dosa', orders: 87, growth: 15, revenue: 5220 },
  { name: 'Chole Bhature', orders: 76, growth: 5, revenue: 5320 },
];

const customerMetrics = [
  { name: 'New Customers', value: 156, fill: 'hsl(142, 76%, 36%)' },
  { name: 'Returning', value: 420, fill: 'hsl(157, 72%, 50%)' },
  { name: 'VIP Members', value: 85, fill: 'hsl(145, 60%, 65%)' },
];

const satisfactionData = [
  { name: 'Excellent', value: 65, fill: 'hsl(142, 76%, 36%)' },
  { name: 'Good', value: 25, fill: 'hsl(157, 72%, 50%)' },
  { name: 'Average', value: 8, fill: 'hsl(145, 60%, 70%)' },
  { name: 'Poor', value: 2, fill: 'hsl(0, 60%, 60%)' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-xl p-3 shadow-elevated">
        <p className="font-semibold text-sm mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {typeof entry.value === 'number' && entry.name?.toLowerCase().includes('revenue') 
              ? `₹${entry.value.toLocaleString()}` 
              : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Analytics = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'detailed'>('overview');

  const stats = [
    { 
      label: 'Total Revenue', 
      value: '₹72,450', 
      change: '+18.5%', 
      trend: 'up', 
      icon: IndianRupee,
      subtext: 'This month',
      gradient: 'from-primary to-accent'
    },
    { 
      label: 'Total Orders', 
      value: '892', 
      change: '+12.3%', 
      trend: 'up', 
      icon: Utensils,
      subtext: 'This month',
      gradient: 'from-accent to-primary'
    },
    { 
      label: 'New Customers', 
      value: '156', 
      change: '+22.1%', 
      trend: 'up', 
      icon: Users,
      subtext: 'This month',
      gradient: 'from-primary to-accent'
    },
    { 
      label: 'Avg Rating', 
      value: '4.6', 
      change: '+0.3', 
      trend: 'up', 
      icon: Star,
      subtext: 'Out of 5',
      gradient: 'from-accent to-primary'
    },
  ];

  const quickStats = [
    { label: 'Avg Order Value', value: '₹81', icon: Target, change: '+5.2%' },
    { label: 'Peak Hour Orders', value: '92', icon: Zap, change: '+8.1%' },
    { label: 'Customer Retention', value: '73%', icon: Activity, change: '+4.5%' },
    { label: 'Repeat Orders', value: '67%', icon: PieIcon, change: '+6.8%' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-20 lg:pb-0 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Analytics Dashboard</h1>
            <p className="text-muted-foreground">Track your mess performance and insights</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 hover-scale">
              <Calendar className="h-4 w-4" />
              Last 30 Days
            </Button>
            <Button className="gradient-primary text-primary-foreground gap-2 hover-scale shadow-soft">
              <ArrowDownRight className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card 
              key={stat.label} 
              className="shadow-soft overflow-hidden group hover:shadow-elevated transition-all duration-300 hover-lift animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-5 relative">
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300" 
                     style={{ backgroundImage: `linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))` }} />
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-soft`}>
                    <stat.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                    stat.trend === 'up' 
                      ? 'text-success bg-success/10' 
                      : 'text-destructive bg-destructive/10'
                  }`}>
                    {stat.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {stat.change}
                  </div>
                </div>
                <div>
                  <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                  <p className="text-xs text-muted-foreground/70">{stat.subtext}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => (
            <Card 
              key={stat.label} 
              className="shadow-soft hover:shadow-elevated transition-all duration-300 group animate-fade-in-up"
              style={{ animationDelay: `${(index + 4) * 0.1}s` }}
            >
              <CardContent className="p-4 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-secondary group-hover:bg-primary/10 transition-colors">
                  <stat.icon className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-lg font-bold">{stat.value}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <span className="text-xs text-success font-medium">{stat.change}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Revenue Trend with Profit */}
          <Card className="lg:col-span-2 shadow-soft animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Revenue & Profit Trend
                  </CardTitle>
                  <CardDescription>Monthly performance over the last 6 months</CardDescription>
                </div>
                <Badge variant="secondary" className="bg-success/10 text-success">
                  +18.5% growth
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={monthlyData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(142, 76%, 36%)" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="hsl(142, 76%, 36%)" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(157, 72%, 50%)" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="hsl(157, 72%, 50%)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                    <XAxis dataKey="month" className="text-xs" tickLine={false} axisLine={false} />
                    <YAxis className="text-xs" tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v/1000}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area 
                      type="monotone" 
                      dataKey="revenue" 
                      name="Revenue"
                      stroke="hsl(142, 76%, 36%)" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorRevenue)" 
                      animationDuration={1500}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="profit" 
                      name="Profit"
                      stroke="hsl(157, 72%, 50%)" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorProfit)" 
                      animationDuration={1500}
                      animationBegin={300}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="orders" 
                      name="Orders"
                      stroke="hsl(145, 60%, 70%)" 
                      strokeWidth={2}
                      dot={{ r: 4, fill: 'hsl(145, 60%, 70%)' }}
                      animationDuration={1500}
                      animationBegin={600}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-xs font-medium">Revenue</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-xs font-medium">Profit</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(145, 60%, 70%)' }} />
                  <span className="text-xs font-medium">Orders</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Meal Distribution - Animated Donut */}
          <Card className="shadow-soft animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <Utensils className="h-5 w-5 text-primary" />
                Meal Distribution
              </CardTitle>
              <CardDescription>Orders by meal type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <defs>
                      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.2"/>
                      </filter>
                    </defs>
                    <Pie
                      data={mealDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={4}
                      dataKey="value"
                      animationDuration={1000}
                      animationBegin={200}
                    >
                      {mealDistribution.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={entry.fill} 
                          strokeWidth={0}
                          style={{ filter: 'url(#shadow)' }}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 mt-2">
                {mealDistribution.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }} />
                    <span className="text-xs font-medium">{item.name}</span>
                    <span className="text-xs text-muted-foreground">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Second Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Weekly Comparison with Growth */}
          <Card className="shadow-soft animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Weekly Performance
                  </CardTitle>
                  <CardDescription>This week vs last week comparison</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyComparison} barGap={4}>
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(142, 76%, 40%)" />
                        <stop offset="100%" stopColor="hsl(142, 76%, 32%)" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                    <XAxis dataKey="day" className="text-xs" tickLine={false} axisLine={false} />
                    <YAxis className="text-xs" tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar 
                      dataKey="thisWeek" 
                      name="This Week" 
                      fill="url(#barGradient)" 
                      radius={[6, 6, 0, 0]}
                      animationDuration={1000}
                    />
                    <Bar 
                      dataKey="lastWeek" 
                      name="Last Week" 
                      fill="hsl(145, 30%, 80%)" 
                      radius={[6, 6, 0, 0]}
                      animationDuration={1000}
                      animationBegin={300}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-xs font-medium">This Week</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(145, 30%, 80%)' }} />
                  <span className="text-xs font-medium">Last Week</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Peak Hours with Revenue */}
          <Card className="shadow-soft animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Peak Hours Analysis
                  </CardTitle>
                  <CardDescription>Orders and revenue by hour</CardDescription>
                </div>
                <Badge variant="secondary" className="bg-primary/10 text-primary">Peak: 8PM</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={hourlyData}>
                    <defs>
                      <linearGradient id="colorHour" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(157, 72%, 45%)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(157, 72%, 45%)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                    <XAxis dataKey="hour" className="text-xs" tickLine={false} axisLine={false} />
                    <YAxis className="text-xs" tickLine={false} axisLine={false} yAxisId="left" />
                    <YAxis className="text-xs" tickLine={false} axisLine={false} yAxisId="right" orientation="right" tickFormatter={(v) => `₹${v/1000}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area 
                      type="monotone" 
                      dataKey="orders" 
                      name="Orders"
                      fill="url(#colorHour)" 
                      strokeWidth={0}
                      yAxisId="left"
                      animationDuration={1500}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="orders" 
                      name="Orders"
                      stroke="hsl(157, 72%, 45%)" 
                      strokeWidth={3}
                      dot={{ fill: 'hsl(157, 72%, 45%)', strokeWidth: 0, r: 4 }}
                      activeDot={{ r: 6, fill: 'hsl(157, 72%, 45%)' }}
                      yAxisId="left"
                      animationDuration={1500}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="revenue" 
                      name="Revenue"
                      stroke="hsl(142, 76%, 36%)" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                      yAxisId="right"
                      animationDuration={1500}
                      animationBegin={500}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Third Row - Customer Insights & Top Meals */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Customer Segments */}
          <Card className="shadow-soft animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Customer Segments
              </CardTitle>
              <CardDescription>Distribution of customer types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart 
                    cx="50%" 
                    cy="50%" 
                    innerRadius="30%" 
                    outerRadius="90%" 
                    data={customerMetrics}
                    startAngle={180}
                    endAngle={0}
                  >
                    <RadialBar 
                      dataKey="value" 
                      cornerRadius={10}
                      animationDuration={1500}
                    />
                    <Tooltip content={<CustomTooltip />} />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-2">
                {customerMetrics.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.fill }} />
                      <span className="text-muted-foreground">{item.name}</span>
                    </div>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Satisfaction */}
          <Card className="shadow-soft animate-fade-in-up" style={{ animationDelay: '0.65s' }}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                Customer Satisfaction
              </CardTitle>
              <CardDescription>Rating distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={satisfactionData}
                      cx="50%"
                      cy="50%"
                      outerRadius={70}
                      dataKey="value"
                      animationDuration={1000}
                    >
                      {satisfactionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} strokeWidth={0} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {satisfactionData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.fill }} />
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="font-medium ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Growth Overview */}
          <Card className="shadow-soft animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Growth Metrics
              </CardTitle>
              <CardDescription>Key performance indicators</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Revenue Growth', value: 18.5, target: 15 },
                { label: 'Order Volume', value: 12.3, target: 10 },
                { label: 'Customer Acquisition', value: 22.1, target: 20 },
                { label: 'Repeat Rate', value: 8.2, target: 10 },
              ].map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{metric.label}</span>
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold ${metric.value >= metric.target ? 'text-success' : 'text-muted-foreground'}`}>
                        {metric.value}%
                      </span>
                      {metric.value >= metric.target ? (
                        <ArrowUpRight className="h-3.5 w-3.5 text-success" />
                      ) : (
                        <ArrowDownRight className="h-3.5 w-3.5 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ 
                        width: `${Math.min(metric.value / metric.target * 100, 100)}%`,
                        background: metric.value >= metric.target 
                          ? 'linear-gradient(90deg, hsl(142, 76%, 36%), hsl(157, 72%, 50%))'
                          : 'hsl(var(--muted-foreground))'
                      }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Top Meals */}
        <Card className="shadow-soft animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-primary" />
                  Top Performing Meals
                </CardTitle>
                <CardDescription>Most ordered meals with revenue this month</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="hover-scale">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topMeals.map((meal, index) => (
                <div 
                  key={meal.name} 
                  className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-all duration-200 hover-lift group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shadow-soft transition-transform group-hover:scale-110 ${
                      index === 0 ? 'gradient-primary text-primary-foreground' : 
                      index === 1 ? 'bg-accent/20 text-accent-foreground' : 
                      'bg-muted text-muted-foreground'
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold">{meal.name}</p>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span>{meal.orders} orders</span>
                        <span>•</span>
                        <span className="text-primary font-medium">₹{meal.revenue.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-full ${
                    meal.growth >= 0 ? 'text-success bg-success/10' : 'text-destructive bg-destructive/10'
                  }`}>
                    {meal.growth >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                    {Math.abs(meal.growth)}%
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;