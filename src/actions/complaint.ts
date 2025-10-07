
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
import {
  suggestDepartment,
  SuggestDepartmentInput,
  SuggestDepartmentOutput,
} from "@/ai/flows/suggest-department";

export async function suggestDepartmentAction(
  data: SuggestDepartmentInput
): Promise<SuggestDepartmentOutput> {
  try {
    const suggestion = await suggestDepartment(data);
    return suggestion;
  } catch (error) {
    console.error("Error suggesting department:", error);
    throw new Error("Failed to suggest department.");
  }
}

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
  userId: string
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

    const finalComplaintData = {
      ...parsedData.data,
      userId: userId,
      status: "Pending",
      submittedAt: serverTimestamp(),
      remarks: "",
    };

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
