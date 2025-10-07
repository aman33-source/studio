
"use client";

import { ComplaintsDataTable } from "@/components/complaints-data-table";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { complaints } from "@/lib/data";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";

export default function AdminDashboardPage() {
  const departmentData = complaints.reduce((acc, complaint) => {
    const dept = complaint.department;
    if (!acc[dept]) {
      acc[dept] = { name: dept, total: 0 };
    }
    acc[dept].total++;
    return acc;
  }, {} as Record<string, { name: string; total: number }>);

  const chartData = Object.values(departmentData);

  const totalComplaints = complaints.length;
  const resolvedComplaints = complaints.filter(c => c.status === 'Resolved').length;
  const pendingComplaints = complaints.filter(c => c.status === 'Pending').length;

  return (
    <main className="flex-1 p-4 sm:p-6 md:p-8">
       <div className="grid gap-4 mb-8">
        <h1 className="font-semibold text-2xl md:text-3xl font-headline text-gray-800 dark:text-white">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">
          View, manage, and update all user complaints.
        </p>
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
            <p className="text-3xl font-bold text-green-600">{resolvedComplaints}</p>
          </CardContent>
        </Card>
        <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-500">{pendingComplaints}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg bg-white/60 dark:bg-black/60 backdrop-blur-sm mb-8">
        <CardHeader>
          <CardTitle>Complaints by Department</CardTitle>
          <CardDescription>
            A summary of complaints distributed across various departments.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData}>
              <XAxis
                dataKey="name"
                stroke="hsl(var(--foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                angle={-45}
                textAnchor="end"
                height={70}
              />
              <YAxis
                stroke="hsl(var(--foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--background))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
              />
              <Legend />
              <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <ComplaintsDataTable data={complaints} />
    </main>
  );
}
