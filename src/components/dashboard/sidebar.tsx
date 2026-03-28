"use client";

import { usePathname } from "next/navigation";
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  Tractor,
  Leaf,
  Database,
  BrainCircuit,
  MessageSquare,
  LifeBuoy,
  Settings,
  FlaskConical,
  CloudSun,
} from "lucide-react";
import Link from "next/link";
import { Separator } from "../ui/separator";

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/farmers", label: "Farmers", icon: Users },
  { href: "/farms", label: "Farms", icon: Tractor },
  { href: "/crops", label: "Crops", icon: Leaf },
  { href: "/soil-analysis", label: "Soil Analysis", icon: FlaskConical },
  { href: "/data-portal", label: "Data Portal", icon: Database },
  { href: "/predictions", label: "Predictions", icon: BrainCircuit },
  { href: "/weather", label: "Weather", icon: CloudSun },
  { href: "/feedback", label: "Feedback", icon: MessageSquare },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
            <Tractor className="h-8 w-8 text-primary" />
            <div className="flex flex-col">
                <h2 className="font-headline text-lg font-bold text-sidebar-primary">HarvesterAI</h2>
                <p className="text-xs text-sidebar-foreground/80">Agricultural Intelligence</p>
            </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-2">
        <Separator className="my-2 bg-sidebar-border" />
        <SidebarMenu>
             <SidebarMenuItem>
                <SidebarMenuButton tooltip="Support">
                    <LifeBuoy />
                    <span>Support</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                    <Settings />
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
