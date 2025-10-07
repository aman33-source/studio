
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
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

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

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 bg-white/80 dark:bg-black/80 m-4 rounded-lg shadow-lg">
      <div className="grid gap-4">
        <h1 className="font-semibold text-2xl md:text-3xl font-headline">
          Complaint Management
        </h1>
        <p className="text-muted-foreground">
          View, manage, and update all user complaints.
        </p>
      </div>

      <Card className="shadow-md">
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
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                angle={-45}
                textAnchor="end"
              />
              <YAxis
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <ComplaintsDataTable data={complaints} />
    </main>
  );
}
