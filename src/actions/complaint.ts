"use server";

import {
  predictComplaintResolutionTime,
  PredictComplaintResolutionTimeInput,
  PredictComplaintResolutionTimeOutput,
} from "@/ai/flows/predict-complaint-resolution-time";
import { complaintSchema } from "@/lib/schemas";
import { z } from "zod";

export async function predictResolutionAction(
  data: PredictComplaintResolutionTimeInput
): Promise<PredictComplaintResolutionTimeOutput> {
  try {
    const prediction = await predictComplaintResolutionTime(data);
    return prediction;
  } catch (error) {
    console.error("Error predicting resolution time:", error);
    // In a real app, you might want to return a more structured error
    throw new Error("Failed to predict resolution time.");
  }
}

export async function submitComplaintAction(
  data: z.infer<typeof complaintSchema>
) {
  // Zod validation
  const parsedData = complaintSchema.safeParse(data);
  if (!parsedData.success) {
    return {
      success: false,
      error: "Invalid data provided.",
    };
  }

  // In a real application, you would save this data to Firebase Firestore
  console.log("Submitting complaint to Firestore:", parsedData.data);

  // Simulate a delay for network request
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Here you would also handle file uploads to Firebase Storage if a file is present.

  console.log("Complaint submitted successfully.");

  return {
    success: true,
    message: "Complaint submitted successfully!",
  };
}
