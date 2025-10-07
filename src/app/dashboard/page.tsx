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
import { ArrowRight, PlusCircle } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const userComplaints = complaints.slice(0, 3); // Mock: show only first 3 for this user

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="flex items-center">
        <h1 className="font-semibold text-2xl md:text-3xl font-headline">My Complaints</h1>
        <Button asChild size="sm" className="ml-auto gap-1">
          <Link href="/dashboard/lodge-complaint">
            New Complaint
            <PlusCircle className="h-4 w-4" />
          </Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {userComplaints.map((complaint) => (
          <Card key={complaint.id} className="shadow-md hover:shadow-lg transition-shadow">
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
                Submitted on {new Date(complaint.submittedAt).toLocaleDateString()}
              </p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm" className="w-full">
                View Details <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
        {userComplaints.length === 0 && (
          <div className="md:col-span-3 text-center py-12">
            <p className="text-muted-foreground">You have not submitted any complaints yet.</p>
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
