
"use server";

import {
  predictComplaintResolutionTime,
  PredictComplaintResolutionTimeInput,
  PredictComplaintResolutionTimeOutput,
} from "@/ai/flows/predict-complaint-resolution-time";
import { getSdks } from "@/firebase";
import { complaintSchema } from "@/lib/schemas";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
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
  data: z.infer<typeof complaintSchema>,
  userId: string,
  userName: string
) {
  const parsedData = complaintSchema.safeParse(data);
  if (!parsedData.success) {
    return {
      success: false,
      error: "Invalid data provided.",
    };
  }

  try {
    const { firestore } = getSdks();
    const complaintsCollection = collection(firestore, "complaints");

    const complaintData = {
      ...parsedData.data,
      userId: userId,
      userName: userName, // Use the name from the form
      status: "Pending",
      submittedAt: serverTimestamp(),
      remarks: "",
    };
    
    // The name is already in parsedData.data, so this is redundant unless we want to ensure it's the authenticated user's name.
    // Let's stick to the form data for flexibility.
    const finalComplaintData = {
        ...parsedData.data,
        userId: userId,
        status: "Pending",
        submittedAt: serverTimestamp(),
        remarks: "",
    }


    const docRef = await addDoc(complaintsCollection, finalComplaintData);

    return {
      success: true,
      complaintId: docRef.id,
      message: "Complaint submitted successfully!",
    };
  } catch (error: any) {
    console.error("Error submitting complaint to Firestore:", error);
    return {
      success: false,
      error: error.message || "Failed to submit complaint.",
    };
  }
}
