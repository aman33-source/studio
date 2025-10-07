
"use client";

import { HotspotMapPlaceholder } from "@/components/hotspot-map";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { departments } from "@/lib/data";

export default function HotspotMapPage() {
  // In a real app, you'd fetch and process complaint data here
  // to generate heatmap data or cluster points.

  return (
    <main className="flex-1 p-4 sm:p-6 md:p-8">
      <div className="grid gap-4 mb-8">
        <h1 className="font-semibold text-2xl md:text-3xl font-headline text-primary">
          Complaint Hotspot Map
        </h1>
        <p className="text-muted-foreground">
          Visualize areas with a high density of complaints.
        </p>
      </div>

      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <CardTitle>Filters</CardTitle>
                <CardDescription>
                  Filter complaints by area or department.
                </CardDescription>
              </div>
              <div className="flex gap-4">
                <Select>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by Area" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Areas</SelectItem>
                    <SelectItem value="springfield">Springfield</SelectItem>
                    <SelectItem value="rivertown">Rivertown</SelectItem>
                    <SelectItem value="green-valley">Green Valley</SelectItem>
                     <SelectItem value="hillside">Hillside</SelectItem>
                      <SelectItem value="lakeside">Lakeside</SelectItem>
                  </SelectContent>
                </Select>
                 <Select>
                  <SelectTrigger className="w-[220px]">
                    <SelectValue placeholder="Filter by Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    {departments.map(dept => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="w-full h-full min-h-[500px]">
            <HotspotMapPlaceholder />
        </div>
      </div>
    </main>
  );
}
