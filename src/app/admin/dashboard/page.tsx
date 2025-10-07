
"use client";

import { ComplaintsDataTable } from "@/components/complaints-data-table";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { complaints, reviews } from "@/lib/data";
import { useMemo } from "react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";

export default function AdminDashboardPage() {
  const { chartData, departmentRatings, totalComplaints, resolvedComplaints, pendingComplaints } = useMemo(() => {
    const departmentData = complaints.reduce((acc, complaint) => {
      const dept = complaint.department;
      if (!acc[dept]) {
        acc[dept] = { name: dept, total: 0 };
      }
      acc[dept].total++;
      return acc;
    }, {} as Record<string, { name: string; total: number }>);

    const departments = Object.keys(departmentData);

    const departmentRatings = departments.map(dept => {
      const relevantReviews = reviews.filter(review => {
        const complaint = complaints.find(c => c.id === review.complaintId);
        return complaint && complaint.department === dept;
      });
      const totalRating = relevantReviews.reduce((sum, review) => sum + review.rating, 0);
      const averageRating = relevantReviews.length > 0 ? totalRating / relevantReviews.length : 0;
      return { name: dept, "avgRating": averageRating };
    });

    return {
      chartData: Object.values(departmentData),
      departmentRatings,
      totalComplaints: complaints.length,
      resolvedComplaints: complaints.filter(c => c.status === 'Resolved').length,
      pendingComplaints: complaints.filter(c => c.status === 'Pending').length,
    };
  }, []);

  return (
    <main className="flex-1 p-4 sm:p-6 md:p-8">
       <div className="grid gap-4 mb-8">
        <h1 className="font-semibold text-2xl md:text-3xl font-headline text-primary">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">
          View, manage, and update all user complaints.
        </p>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Total Complaints</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{totalComplaints}</p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle>Resolved</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">{resolvedComplaints}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-500">{pendingComplaints}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 md:grid-cols-2 mb-8">
        <Card className="shadow-lg">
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
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Average Department Ratings</CardTitle>
             <CardDescription>
              User satisfaction ratings for resolved complaints by department.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <ResponsiveContainer width="100%" height={350}>
              <BarChart data={departmentRatings}>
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
                  domain={[0, 5]}
                  tickFormatter={(value) => `${value} ★`}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                   formatter={(value: number) => [`${value.toFixed(1)} ★`, "Avg. Rating"]}
                />
                <Legend />
                <Bar dataKey="avgRating" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>


      <ComplaintsDataTable data={complaints} />
    </main>
  );
}
