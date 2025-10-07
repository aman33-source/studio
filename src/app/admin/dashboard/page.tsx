import { ComplaintsDataTable } from "@/components/complaints-data-table";
import { complaints } from "@/lib/data";

export default function AdminDashboardPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="grid gap-4">
        <h1 className="font-semibold text-2xl md:text-3xl font-headline">
          Complaint Management
        </h1>
        <p className="text-muted-foreground">
          View, manage, and update all user complaints.
        </p>
      </div>
      <ComplaintsDataTable data={complaints} />
    </main>
  );
}
