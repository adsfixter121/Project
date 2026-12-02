import { CalendarDays, Download } from "lucide-react";
import DashboardShell from "@/components/layout/DashboardShell";
import StatsOverview from "@/components/leads/StatsOverview";
import LeadsTable from "@/components/leads/LeadsTable";
import { leads } from "@/data/leads";

export default function LeadsPage() {
  return (
    <DashboardShell activeNav="Leads">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-h1">All Leads</h1>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            className="text-body-16 flex h-11 items-center gap-3 rounded-lg border border-stroke px-5 hover:bg-surface"
          >
            <CalendarDays className="size-5" strokeWidth={1.5} />
            Jan 2026 - Feb 2026
          </button>
          <button
            type="button"
            className="text-body-16 flex h-11 items-center gap-2.5 rounded-lg border border-stroke px-5 hover:bg-surface"
          >
            <Download className="size-5" strokeWidth={1.5} />
            Export
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-5">
        <StatsOverview />
        <LeadsTable leads={leads} />
      </div>
    </DashboardShell>
  );
}
