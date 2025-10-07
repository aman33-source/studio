import { ComplaintForm } from "@/components/complaint-form";

export default function LodgeComplaintPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="grid gap-4">
        <h1 className="font-semibold text-2xl md:text-3xl font-headline">
          Lodge a New Complaint
        </h1>
        <p className="text-muted-foreground">
          Please fill out the form below to submit your complaint. Provide as
          much detail as possible.
        </p>
      </div>
      <div className="max-w-2xl">
        <ComplaintForm />
      </div>
    </main>
  );
}
