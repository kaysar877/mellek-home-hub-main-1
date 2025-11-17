import { Building2, Users, TrendingUp, DollarSign, Home, Award } from "lucide-react";
import { KPICard } from "@/components/admin/KPICard";
import { Card } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const kpiData = [
  { title: "Total Listings", value: "1,247", change: "+12.5%", icon: Building2, trend: "up" as const },
  { title: "Active Users", value: "8,349", change: "+8.2%", icon: Users, trend: "up" as const },
  { title: "Sold Properties", value: "342", change: "+15.3%", icon: Award, trend: "up" as const },
  { title: "Monthly Revenue", value: "$124.5K", change: "+23.1%", icon: DollarSign, trend: "up" as const },
];

const listingTrends = [
  { month: "Jan", listings: 145 },
  { month: "Feb", listings: 178 },
  { month: "Mar", listings: 190 },
  { month: "Apr", listings: 165 },
  { month: "May", listings: 210 },
  { month: "Jun", listings: 235 },
];

const userGrowth = [
  { month: "Jan", users: 6420 },
  { month: "Feb", users: 6845 },
  { month: "Mar", users: 7234 },
  { month: "Apr", users: 7678 },
  { month: "May", users: 8023 },
  { month: "Jun", users: 8349 },
];

const propertyTypes = [
  { name: "Villas", value: 450, color: "hsl(214, 89%, 55%)" },
  { name: "Apartments", value: 380, color: "hsl(142, 76%, 36%)" },
  { name: "Land", value: 230, color: "hsl(38, 92%, 50%)" },
  { name: "Commercial", value: 187, color: "hsl(0, 84%, 60%)" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here\'s what\'s happening with Mellek today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="card-3d p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Listing Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={listingTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))", 
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }} 
              />
              <Bar dataKey="listings" fill="hsl(214, 89%, 55%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="card-3d p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">User Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))", 
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="users" 
                stroke="hsl(142, 76%, 36%)" 
                strokeWidth={3}
                dot={{ fill: "hsl(142, 76%, 36%)", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Property Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="card-3d p-6 lg:col-span-1">
          <h3 className="text-lg font-bold text-foreground mb-4">Property Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={propertyTypes}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {propertyTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card className="card-3d p-6 lg:col-span-2">
          <h3 className="text-lg font-bold text-foreground mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {[
              { action: "New property listed", user: "Agent Sarah", time: "2 minutes ago", icon: Home },
              { action: "User verified", user: "John Doe", time: "15 minutes ago", icon: Users },
              { action: "Transaction completed", user: "Payment #12345", time: "1 hour ago", icon: DollarSign },
              { action: "Property sold", user: "Villa in Marrakech", time: "3 hours ago", icon: Award },
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-smooth">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <activity.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.user}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
