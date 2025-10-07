
"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { complaints } from "@/lib/data";
import { ArrowRight, FileEdit } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import {
  Pie,
  ResponsiveContainer,
  Cell,
  Bar as RechartsBar,
  BarChart as RechartsBarChart,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
} from "recharts";
import { useUser } from "@/firebase";

export default function DashboardPage() {
  const { user } = useUser();

  const userComplaints = useMemo(() => {
    if (!user) return [];
    return complaints.filter(
      (c) => c.userName === (user.displayName || "John Doe")
    );
  }, [user]);

  const {
    pieData,
    barData,
    totalComplaints,
    resolvedComplaints,
    pendingComplaints,
  } = useMemo(() => {
    const statusData = userComplaints.reduce(
      (acc, complaint) => {
        const status = complaint.status;
        if (!acc[status]) {
          acc[status] = { name: status, value: 0 };
        }
        acc[status].value++;
        return acc;
      },
      {} as Record<string, { name: string; value: number }>
    );

    const departmentData = userComplaints.reduce(
      (acc, complaint) => {
        const dept = complaint.department;
        if (!acc[dept]) {
          acc[dept] = { name: dept, total: 0 };
        }
        acc[dept].total++;
        return acc;
      },
      {} as Record<string, { name: string; total: number }>
    );

    return {
      pieData: Object.values(statusData),
      barData: Object.values(departmentData),
      totalComplaints: userComplaints.length,
      resolvedComplaints: userComplaints.filter(
        (c) => c.status === "Resolved"
      ).length,
      pendingComplaints: userComplaints.filter((c) => c.status === "Pending")
        .length,
    };
  }, [userComplaints]);

  const COLORS = {
    Pending: "hsl(var(--muted-foreground) / 0.5)",
    "In Review": "hsl(var(--secondary))",
    Resolved: "hsl(var(--primary))",
  };
  
  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };


  return (
    <main className="flex-1 p-4 sm:p-6 md:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white font-headline">
            Welcome, {user?.displayName || "User"}
          </h1>
          <p className="text-muted-foreground">
            Here's a summary of your activities.
          </p>
        </div>
        <div className="flex gap-2 mt-4 sm:mt-0">
          <Button asChild>
            <Link href="/dashboard/lodge-complaint">
              <FileEdit className="mr-2 h-4 w-4" /> Lodge Complaint
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard/profile">Profile</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Total Complaints</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{totalComplaints}</p>
          </CardContent>
        </Card>
        <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Resolved</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">
              {resolvedComplaints}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-500">
              {pendingComplaints}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 md:grid-cols-2 mb-8">
         <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Complaints by Status</CardTitle>
              <CardDescription>A breakdown of your complaint statuses.</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                 <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={renderCustomizedLabel}
                    outerRadius={100}
                    innerRadius={60}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          COLORS[entry.name as keyof typeof COLORS] || "#000000"
                        }
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Complaints by Department</CardTitle>
              <CardDescription>Which departments you've contacted the most.</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={barData}>
                  <XAxis
                    dataKey="name"
                    stroke="hsl(var(--foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="hsl(var(--foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}`}
                  />
                   <Tooltip
                    cursor={{fill: 'hsl(var(--muted))'}}
                    contentStyle={{
                      background: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                  />
                   <Legend />
                  <RechartsBar dataKey="total" name="Complaints" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </RechartsBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
      </div>

       <div className="mb-4">
        <h2 className="font-semibold text-xl md:text-2xl font-headline">
          Recent Complaints
        </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {userComplaints.slice(0, 6).map((complaint) => (
            <Card
              key={complaint.id}
              className="shadow-md hover:shadow-lg transition-shadow bg-white/60 dark:bg-black/60 backdrop-blur-sm"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {complaint.department}
                </CardTitle>
                <Badge
                  variant={
                    complaint.status === "Resolved"
                      ? "default"
                      : complaint.status === "In Review"
                      ? "secondary"
                      : "outline"
                  }
                  className={
                    complaint.status === "Resolved"
                      ? "bg-green-600 text-white"
                      : ""
                  }
                >
                  {complaint.status}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="text-lg font-bold font-headline truncate">
                  {complaint.complaintType}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Submitted on{" "}
                  {new Date(complaint.submittedAt).toLocaleDateString()}
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline" size="sm" className="w-full">
                  <Link href={`/dashboard/complaint/${complaint.id}`}>
                    View Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
          {userComplaints.length === 0 && (
            <div className="md:col-span-3 text-center py-12">
              <p className="text-muted-foreground">
                You have not submitted any complaints yet.
              </p>
              <Button asChild className="mt-4">
                <Link href="/dashboard/lodge-complaint">
                  Lodge Your First Complaint
                </Link>
              </Button>
            </div>
          )}
        </div>
      
    </main>
  );
}
