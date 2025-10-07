
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { complaintSchema } from "@/lib/schemas";
import { departments, complaintTypes } from "@/lib/data";
import {
  predictResolutionAction,
  submitComplaintAction,
  suggestDepartmentAction,
} from "@/actions/complaint";
import { useEffect, useState, useTransition } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { Loader2, Sparkles, Upload, Copy, Wand2 } from "lucide-react";
import {
  PredictComplaintResolutionTimeInput,
  PredictComplaintResolutionTimeOutput,
} from "@/ai/flows/predict-complaint-resolution-time";
import { useUser } from "@/firebase";
import { SuggestDepartmentInput } from "@/ai/flows/suggest-department";

export function ComplaintForm() {
  const { toast } = useToast();
  const { user } = useUser();
  const [isPredicting, setIsPredicting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [prediction, setPrediction] =
    useState<PredictComplaintResolutionTimeOutput | null>(null);
  const [showPredictionDialog, setShowPredictionDialog] = useState(false);
  const [submittedComplaintId, setSubmittedComplaintId] = useState<
    string | null
  >(null);
  const [isSuggesting, startSuggestionTransition] = useTransition();

  const form = useForm<z.infer<typeof complaintSchema>>({
    resolver: zodResolver(complaintSchema),
    defaultValues: {
      name: "",
      place: "",
      department: "",
      complaintType: "",
      description: "",
    },
  });

  useEffect(() => {
    if (user?.displayName) {
      form.setValue("name", user.displayName);
    }
  }, [user, form]);

  const handleSuggestDepartment = () => {
    const description = form.getValues("description");
    if (!description || description.trim().length < 10) {
      toast({
        variant: "destructive",
        title: "Description too short",
        description:
          "Please enter a description of at least 10 characters to get an AI suggestion.",
      });
      return;
    }

    startSuggestionTransition(async () => {
      try {
        const result = await suggestDepartmentAction({
          complaintDescription: description,
        });
        if (result.suggestedDepartment) {
          form.setValue("department", result.suggestedDepartment, {
            shouldValidate: true,
          });
          toast({
            title: "AI Suggestion",
            description: `We've suggested the '${result.suggestedDepartment}' department based on your description.`,
          });
        }
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Suggestion Failed",
          description: "Could not get an AI suggestion for the department.",
        });
      }
    });
  };

  async function handlePredict() {
    const values = form.getValues();
    const data: PredictComplaintResolutionTimeInput = {
      complaintType: values.complaintType,
      department: values.department,
      description: values.description,
    };

    if (!data.complaintType || !data.department || !data.description) {
      toast({
        title: "Missing Information",
        description:
          "Please fill in Department, Complaint Type, and Description to get a prediction.",
        variant: "destructive",
      });
      return;
    }

    setIsPredicting(true);
    try {
      const result = await predictResolutionAction(data);
      setPrediction(result);
      setShowPredictionDialog(true);
    } catch (error) {
      toast({
        title: "Prediction Failed",
        description: "Could not get an estimated resolution time.",
        variant: "destructive",
      });
    } finally {
      setIsPredicting(false);
    }
  }

  async function onSubmit(data: z.infer<typeof complaintSchema>) {
    if (!user) {
      toast({
        title: "Authentication Error",
        description: "You must be logged in to submit a complaint.",
        variant: "destructive",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const result = await submitComplaintAction(data, user.uid);
      if (result.success && result.complaintId) {
        setSubmittedComplaintId(result.complaintId);
        form.reset();
        if (user?.displayName) {
          form.setValue("name", user.displayName);
        }
      } else {
        throw new Error(result.error || "An unknown error occurred.");
      }
    } catch (error: any) {
      toast({
        title: "Submission Failed",
        description:
          error.message ||
          "There was a problem submitting your complaint. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const copyToClipboard = () => {
    if (submittedComplaintId) {
      navigator.clipboard.writeText(submittedComplaintId);
      toast({
        title: "Copied!",
        description: "Complaint ID copied to clipboard.",
      });
    }
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="place"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Place / City</FormLabel>
                  <FormControl>
                    <Input placeholder="City or District" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          
           <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe your complaint in detail..."
                    className="resize-y min-h-[120px]"
                    {...field}
                  />
                </FormControl>
                 <FormDescription>
                  Not sure which department to choose? Describe the issue and
                  click the magic wand for an AI suggestion.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />


          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="department"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Department</FormLabel>
                  <div className="flex items-center gap-2">
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a department" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={handleSuggestDepartment}
                      disabled={isSuggesting}
                      title="Suggest Department (AI)"
                    >
                      {isSuggesting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Wand2 className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="complaintType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Complaint Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a complaint type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {complaintTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="attachment"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Media Upload</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Upload className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="file"
                      className="pl-10 file:cursor-pointer"
                      onChange={(e) => field.onChange(e.target.files?.[0])}
                      accept="image/*,video/*"
                    />
                  </div>
                </FormControl>
                <FormDescription>
                  Attach an image or video from your gallery.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              type="submit"
              disabled={isSubmitting || isPredicting || isSuggesting}
              className="w-full flex-1"
            >
              {isSubmitting && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Submit Complaint
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handlePredict}
              disabled={isPredicting || isSubmitting || isSuggesting}
              className="w-full sm:w-auto"
            >
              {isPredicting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Predict Resolution Time
            </Button>
          </div>
        </form>
      </Form>
      <AlertDialog
        open={showPredictionDialog}
        onOpenChange={setShowPredictionDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Sparkles className="text-primary" /> AI-Powered Time Estimate
            </AlertDialogTitle>
            <AlertDialogDescription>
              Based on historical data for similar complaints, here is our
              prediction:
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="my-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Estimated Resolution Time
              </p>
              <p className="text-3xl font-bold text-primary font-headline">
                {prediction?.estimatedResolutionTime}
              </p>
            </div>
            <div className="text-center mt-4">
              <p className="text-sm text-muted-foreground">Confidence Level</p>
              <p className="text-lg font-semibold text-primary">
                {prediction?.confidenceLevel}
              </p>
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction>Got it!</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog
        open={!!submittedComplaintId}
        onOpenChange={() => setSubmittedComplaintId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Complaint Submitted Successfully!</AlertDialogTitle>
            <AlertDialogDescription>
              Please save your Complaint ID for future reference.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="my-4 p-4 bg-muted rounded-md flex items-center justify-between">
            <code className="font-mono text-sm font-semibold text-primary">
              {submittedComplaintId}
            </code>
            <Button variant="ghost" size="icon" onClick={copyToClipboard}>
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setSubmittedComplaintId(null)}>
              Close
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
