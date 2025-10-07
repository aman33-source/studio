import { MainNav } from "@/components/dashboard-nav";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
} from "@/components/ui/sidebar";
import { UserNav } from "@/components/user-nav";
import { useUser } from "@/firebase";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
           <div className="flex items-center gap-2 p-2">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg group-data-[collapsible=icon]:hidden">Nirikshan</span>
            </div>
        </SidebarHeader>
        <SidebarContent>
          <MainNav isAdmin={true} />
        </SidebarContent>
        <SidebarFooter className="group-data-[collapsible=icon]:hidden">
          <UserNav />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
         <header className="sticky top-0 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <SidebarTrigger className="sm:hidden" />
             <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4 justify-end">
              <div className="hidden sm:block">
                 <UserNav />
              </div>
            </div>
          </header>
        <main className="flex-1 p-4 sm:p-6 md:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
