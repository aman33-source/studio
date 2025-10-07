
"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { complaints } from "@/lib/data";
import { ArrowRight, PlusCircle, PieChart, BarChart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  Pie,
  ResponsiveContainer,
  Cell,
  Bar as RechartsBar,
  BarChart as RechartsBarChart,
  XAxis,
  YAxis,
} from "recharts";
import { useUser } from "@/firebase";

export default function DashboardPage() {
  const { user } = useUser();
  const userComplaints = complaints.filter(
    (c) => c.userName === (user?.displayName || "John Doe")
  ); // Mock: filter for user
  const [view, setView] = useState<"cards" | "chart">("cards");

  const statusData = userComplaints.reduce((acc, complaint) => {
    const status = complaint.status;
    if (!acc[status]) {
      acc[status] = { name: status, value: 0 };
    }
    acc[status].value++;
    return acc;
  }, {} as Record<string, { name: string; value: number }>);

  const pieData = Object.values(statusData);
  const COLORS = {
    Pending: "hsl(var(--muted-foreground))",
    "In Review": "hsl(var(--secondary-foreground))",
    Resolved: "hsl(var(--primary))",
  };

  const departmentData = userComplaints.reduce((acc, complaint) => {
    const dept = complaint.department;
    if (!acc[dept]) {
      acc[dept] = { name: dept, total: 0 };
    }
    acc[dept].total++;
    return acc;
  }, {} as Record<string, { name: string; total: number }>);

  const barData = Object.values(departmentData);

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 bg-white/80 dark:bg-black/80 m-4 rounded-lg shadow-lg">
      <div className="flex items-center">
        <h1 className="font-semibold text-2xl md:text-3xl font-headline">
          My Complaints
        </h1>
        <div className="ml-auto flex items-center gap-2">
          <Button
            variant={view === "cards" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("cards")}
          >
            Cards
          </Button>
          <Button
            variant={view === "chart" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("chart")}
          >
            <PieChart className="h-4 w-4 mr-2" />
            Chart
          </Button>

          <Button asChild size="sm" className="gap-1">
            <Link href="/dashboard/lodge-complaint">
              New Complaint
              <PlusCircle className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
      {view === "cards" ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {userComplaints.map((complaint) => (
            <Card
              key={complaint.id}
              className="shadow-md hover:shadow-lg transition-shadow"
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
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Complaints by Status</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  nameKey="name"
                  label={(props) =>
                    `${props.name}: ${props.value}`
                  }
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
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Complaints by Department</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={barData}>
                  <XAxis
                    dataKey="name"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}`}
                  />
                  <RechartsBar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </RechartsBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}
    </main>
  );
}
