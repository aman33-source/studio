
"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  FileEdit,
  LayoutDashboard,
  Search,
  User,
  ShieldCheck,
  Users,
  Settings,
  Map,
} from "lucide-react";

type NavItem = {
  name: string;
  href: string;
  icon: React.ElementType;
};

const userNavItems: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  {
    name: "Lodge Complaint",
    href: "/dashboard/lodge-complaint",
    icon: FileEdit,
  },
  {
    name: "Track Complaint",
    href: "/dashboard/track-complaint",
    icon: Search,
  },
   { name: "Hotspot Map", href: "/admin/hotspot-map", icon: Map },
  { name: "Profile", href: "/dashboard/profile", icon: User },
];

const adminNavItems: NavItem[] = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Hotspot Map", href: "/admin/hotspot-map", icon: Map },
  { name: "User Mgt", href: "#", icon: Users },
  { name: "Settings", href: "#", icon: Settings },
];

export function MainNav({
  isAdmin = false,
}: {
  isAdmin?: boolean;
}) {
  const pathname = usePathname();
  const navItems = isAdmin ? adminNavItems : userNavItems;

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.name}>
          <Link href={item.href} passHref>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={item.name}
            >
              <div>
                <item.icon />
                <span>{item.name}</span>
              </div>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

// Kept for simple nav cases outside of sidebar
export default function DashboardNav({ navItems }: { navItems: NavItem[] }) {
  const pathname = usePathname();

  return (
    <>
      {navItems.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={cn(
            "text-muted-foreground transition-colors hover:text-foreground",
            pathname === item.href && "text-foreground"
          )}
        >
          {item.name}
        </Link>
      ))}
    </>
  );
}
