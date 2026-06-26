"use client";

import { useEffect, useState } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';
import { Users, CalendarDays, Ticket, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalEvents: 12,
    totalBookings: 154,
    totalUsers: 89,
    revenue: 45000
  });

  const [loading, setLoading] = useState(true);

  // Mock data for charts
  const revenueData = [
    { name: 'Jan', total: 4000 },
    { name: 'Feb', total: 3000 },
    { name: 'Mar', total: 2000 },
    { name: 'Apr', total: 2780 },
    { name: 'May', total: 1890 },
    { name: 'Jun', total: 2390 },
    { name: 'Jul', total: 3490 },
  ];

  const bookingData = [
    { name: 'Mon', bookings: 20 },
    { name: 'Tue', bookings: 30 },
    { name: 'Wed', bookings: 45 },
    { name: 'Thu', bookings: 25 },
    { name: 'Fri', bookings: 55 },
    { name: 'Sat', bookings: 80 },
    { name: 'Sun', bookings: 65 },
  ];

  useEffect(() => {
    // In a real app, fetch real stats from API
    setTimeout(() => setLoading(false), 1000);
  }, []);

  const statCards = [
    { title: "Total Revenue", value: `₹${stats.revenue}`, icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "Active Events", value: stats.totalEvents, icon: CalendarDays, color: "text-red-600", bg: "bg-red-100" },
    { title: "Total Bookings", value: stats.totalBookings, icon: Ticket, color: "text-indigo-600", bg: "bg-indigo-100" },
    { title: "Total Users", value: stats.totalUsers, icon: Users, color: "text-teal-600", bg: "bg-teal-100" },
  ];

  if (loading) return <div className="animate-pulse flex gap-4">Loading stats...</div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-foreground">Overview</h1>
        <p className="text-slate-500 mt-1">Welcome back, Admin. Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className={`h-14 w-14 rounded-full ${stat.bg} flex items-center justify-center shrink-0`}>
                <Icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                <h3 className="text-2xl font-bold text-foreground">{stat.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-foreground mb-6">Revenue (Past 7 Months)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="total" fill="#1d4ed8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bookings Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-foreground mb-6">Bookings (This Week)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={bookingData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Line type="monotone" dataKey="bookings" stroke="#ef4444" strokeWidth={3} dot={{r: 4, fill: '#ef4444', strokeWidth: 2}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
