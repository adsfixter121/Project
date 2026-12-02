"use client";

import { useState, type ReactNode } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

interface DashboardShellProps {
  activeNav: string;
  children: ReactNode;
}

const CURRENT_USER = {
  firstName: "Tarikul",
  avatar: "https://randomuser.me/api/portraits/men/32.jpg",
};

export default function DashboardShell({ activeNav, children }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-dvh bg-surface">
      <div
        className={`hidden overflow-hidden transition-[width] duration-200 lg:block ${
          sidebarOpen ? "w-60" : "w-0"
        }`}
      >
        <Sidebar activeLabel={activeNav} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden pt-2 pr-2 lg:pl-2">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-2xl border border-b-0 border-stroke bg-white">
          <Header
            userName={CURRENT_USER.firstName}
            avatar={CURRENT_USER.avatar}
            onToggleSidebar={() => setSidebarOpen((open) => !open)}
          />
          <main className="flex-1 overflow-y-auto px-5 py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
