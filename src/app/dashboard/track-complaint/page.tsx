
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
      <div className="w-full max-w-md">
        <Card className="shadow-2xl bg-white/60 dark:bg-black/60 backdrop-blur-lg border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl font-headline text-center text-primary">
              Track Your Complaint
            </CardTitle>
            <CardDescription className="text-center">
              Enter your complaint ID to see the latest status and updates.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleTrack} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="complaintId" className="font-semibold">
                  Complaint ID
                </Label>
                <div className="relative flex items-center">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="complaintId"
                    placeholder="Enter your unique ID..."
                    value={complaintId}
                    onChange={(e) => setComplaintId(e.target.value)}
                    required
                    className="pl-10 h-12 text-lg rounded-full focus:ring-2 focus:ring-primary/50 shadow-inner"
                  />
                </div>
              </div>
              <Button
                type="submit"
                className="w-full h-12 text-lg rounded-full group relative inline-flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary to-secondary font-medium text-primary-foreground hover:text-white focus:outline-none focus:ring-4 focus:ring-cyan-200 dark:focus:ring-cyan-800 shadow-lg hover:shadow-xl transition-shadow"
              >
                 <Search className="mr-2 h-5 w-5" />
                 Track Status
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
