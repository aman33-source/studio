import DashboardNav from "@/components/dashboard-nav";
import { UserNav } from "@/components/user-nav";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { type ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const userNavItems = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Lodge Complaint", href: "/dashboard/lodge-complaint" },
    { name: "Track Complaint", href: "/dashboard/track-complaint" },
    { name: "Profile", href: "/dashboard/profile" },
  ];

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50">
        <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-lg font-semibold md:text-base font-headline"
          >
            <ShieldCheck className="h-6 w-6 text-primary" />
            <span className="mr-4">Nirikshan</span>
          </Link>
          <DashboardNav navItems={userNavItems} />
        </nav>
        {/* Add mobile menu here if needed */}
        <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4 justify-end">
          <UserNav />
        </div>
      </header>
      {children}
    </div>
  );
}
