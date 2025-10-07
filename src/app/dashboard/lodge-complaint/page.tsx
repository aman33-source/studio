import { ComplaintForm } from "@/components/complaint-form";

export default function LodgeComplaintPage() {
  return (
    <main className="flex-1 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white/60 dark:bg-black/60 backdrop-blur-lg rounded-xl shadow-2xl p-6 md:p-8">
        <div className="grid gap-2 text-center mb-8">
          <h1 className="font-semibold text-2xl md:text-3xl font-headline">
            Lodge a New Complaint
          </h1>
          <p className="text-muted-foreground">
            Please fill out the form below to submit your complaint. Provide as
            much detail as possible.
          </p>
        </div>
        <ComplaintForm />
      </div>
    </main>
  );
}
