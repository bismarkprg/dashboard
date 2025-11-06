"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  ArrowRightLeft,
  Megaphone,
  TrendingUp,
  Info,
  Wallet,
} from "lucide-react";

export function MainSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();

  const menuItems = [
    { href: "/", label: "Panel Principal", icon: LayoutDashboard },
    { href: "/p2p", label: "Intercambio P2P", icon: ArrowRightLeft },
    { href: "/my-listings", label: "Mis Publicaciones", icon: Megaphone },
    { href: "/invest", label: "Inversión", icon: TrendingUp },
    { href: "/info", label: "Información", icon: Info },
  ];

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Wallet className="w-8 h-8 text-primary" />
          {state === "expanded" && (
            <h1 className="text-xl font-bold text-primary">CriptoDashboard</h1>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                  className="justify-start"
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
