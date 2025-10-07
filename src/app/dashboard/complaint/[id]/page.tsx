
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { complaints, Complaint, Review, reviews } from "@/lib/data";
import { notFound } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { Bot, Calendar, MapPin, Building, User, Star } from "lucide-react";
import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images.json";
import { Progress } from "@/components/ui/progress";
import { ReviewForm } from "@/components/review-form";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

export default function ComplaintReviewPage({
  params,
}: {
  params: { id: string };
}) {
  const [complaint, setComplaint] = useState<Complaint | null | undefined>(undefined);
  const [review, setReview] = useState<Review | null | undefined>(undefined);

  useEffect(() => {
    // In a real app, you'd fetch this from Firestore using the ID.
    // For now, we simulate a fetch from our mock data.
    const foundComplaint = complaints.find((c) => c.id === params.id);
    setComplaint(foundComplaint);

    if (foundComplaint) {
      const foundReview = reviews.find(r => r.complaintId === foundComplaint.id);
      setReview(foundReview);
    }
  }, [params.id]);


  const complaintImage =
    placeholderImages.find((img) => img.id === "complaint-image") ||
    placeholderImages[0];

  if (complaint === undefined) {
    return (
      <main className="flex flex-1 justify-center items-center">
        <Loader2 className="h-12 w-12 animate-spin" />
      </main>
    );
  }

  if (complaint === null) {
    notFound();
  }

  const getProgressValue = (status: Complaint["status"]) => {
    switch (status) {
      case "Pending":
        return 33;
      case "In Review":
        return 66;
      case "Resolved":
        return 100;
      default:
        return 0;
    }
  };

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="grid gap-4 max-w-4xl mx-auto w-full">
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl md:text-3xl font-headline text-primary">
                  {complaint.complaintType}
                </CardTitle>
                <CardDescription>Complaint ID: {complaint.id}</CardDescription>
              </div>
              <Badge
                variant={
                  complaint.status === "Resolved"
                    ? "default"
                    : complaint.status === "In Review"
                    ? "secondary"
                    : "outline"
                }
                className={`text-lg px-4 py-1 ${
                  complaint.status === "Resolved"
                    ? "bg-green-600 text-white"
                    : ""
                }`}
              >
                {complaint.status}
              </Badge>
            </div>
            <div className="pt-4">
              <Progress value={getProgressValue(complaint.status)} className="w-full" />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Pending</span>
                <span>In Review</span>
                <span>Resolved</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{complaint.userName}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Building className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{complaint.department}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{complaint.place || "Not Provided"}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">
                    {new Date(complaint.submittedAt).toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="relative aspect-video rounded-md overflow-hidden">
                <Image
                  src={complaintImage.imageUrl}
                  alt={complaintImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={complaintImage.imageHint}
                />
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-primary"><path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.41 0l10-10A1 1 0 0 0 22 11l-10-9Z"/><path d="M7 7h.01"/></svg>
                 Complaint Description
              </h3>
              <p className="text-muted-foreground bg-slate-50 dark:bg-slate-900 p-4 rounded-md border">
                {complaint.description}
              </p>
            </div>

            <Separator />

            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary" />
                Admin Remarks
              </h3>
              <div className="text-muted-foreground bg-slate-50 dark:bg-slate-900 p-4 rounded-md border">
                {complaint.remarks ? (
                  <p>{complaint.remarks}</p>
                ) : (
                  <p>
                    Your complaint is currently{" "}
                    <strong>{complaint.status}</strong>. An administrator will
                    review it shortly and provide an update.
                  </p>
                )}
              </div>
            </div>

             {complaint.status === "Resolved" && (
              <>
                <Separator />
                 <div>
                   <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Star className="h-5 w-5 text-primary" />
                      Feedback & Rating
                    </h3>
                  {review ? (
                     <Card className="bg-slate-50 dark:bg-slate-900">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2">
                           {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-6 w-6 ${
                                  i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"
                                }`}
                              />
                            ))}
                        </div>
                         <p className="text-muted-foreground mt-2 italic">"{review.comment}"</p>
                         <p className="text-xs text-muted-foreground text-right mt-2">- You, on {new Date(review.submittedAt).toLocaleDateString()}</p>
                      </CardContent>
                    </Card>
                  ) : (
                     <ReviewForm complaintId={complaint.id} />
                  )}
                 </div>
              </>
            )}

          </CardContent>
        </Card>
      </div>
    </main>
  );
}
