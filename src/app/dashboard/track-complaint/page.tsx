
"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function TrackComplaintPage() {
  const [complaintId, setComplaintId] = useState("");
  const router = useRouter();

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (complaintId.trim()) {
      router.push(`/dashboard/complaint/${complaintId.trim()}`);
    }
  };

  return (
    <main className="flex-1 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl bg-white/60 dark:bg-black/60 backdrop-blur-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-headline text-center">
            Track Your Complaint
          </CardTitle>
          <CardDescription className="text-center">
            Enter your complaint ID to see the latest status and updates.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleTrack} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="complaintId">Complaint ID</Label>
              <Input
                id="complaintId"
                placeholder="e.g., CMP-001"
                value={complaintId}
                onChange={(e) => setComplaintId(e.target.value)}
                required
                className="rounded-full"
              />
            </div>
            <Button type="submit" className="w-full rounded-full">
              <Search className="mr-2 h-4 w-4" />
              Track Status
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
