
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
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell } from "recharts";

export default function AdminDashboardPage() {
  const { chartData, departmentRatings, statusData, totalComplaints, resolvedComplaints, pendingComplaints } = useMemo(() => {
    const departmentData = complaints.reduce((acc, complaint) => {
      const dept = complaint.department;
      if (!acc[dept]) {
        acc[dept] = { name: dept, total: 0 };
      }
      acc[dept].total++;
      return acc;
    }, {} as Record<string, { name: string; total: number }>);

     const statusCounts = complaints.reduce((acc, complaint) => {
      const status = complaint.status;
      if (!acc[status]) {
        acc[status] = { name: status, value: 0 };
      }
      acc[status].value++;
      return acc;
    }, {} as Record<string, { name: string; value: number }>);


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
      statusData: Object.values(statusCounts),
      totalComplaints: complaints.length,
      resolvedComplaints: complaints.filter(c => c.status === 'Resolved').length,
      pendingComplaints: complaints.filter(c => c.status === 'Pending').length,
    };
  }, []);

  const STATUS_COLORS = {
    Pending: "hsl(var(--muted-foreground) / 0.7)",
    "In Review": "hsl(var(--secondary))",
    Resolved: "hsl(var(--primary))",
  };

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

      <div className="grid gap-8 md:grid-cols-3 mb-8">
        <Card className="shadow-lg md:col-span-2">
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
                  cursor={{fill: 'hsl(var(--muted))'}}
                  contentStyle={{
                    background: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                />
                <Legend />
                <Bar dataKey="total" name="Complaints" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
         <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Complaints by Status</CardTitle>
             <CardDescription>
              Current distribution of complaint statuses.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {statusData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          STATUS_COLORS[entry.name as keyof typeof STATUS_COLORS] || "#000000"
                        }
                      />
                    ))}
                  </Pie>
                  <Tooltip
                     contentStyle={{
                      background: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                   />
                  <Legend />
                </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

       <div className="mb-8">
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
                  <Bar dataKey="avgRating" name="Average Rating" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>


      <ComplaintsDataTable data={complaints} />
    </main>
  );
}
