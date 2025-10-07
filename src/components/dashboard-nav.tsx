"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  name: string;
  href: string;
};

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
