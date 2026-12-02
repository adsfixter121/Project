"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowDownWideNarrow,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  EllipsisVertical,
  Search,
} from "lucide-react";
import ChannelIcon from "@/components/leads/ChannelIcon";
import type { Channel, Lead } from "@/types/lead";

type ChannelTab = "all" | Channel;

const TABS: { value: ChannelTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "whatsapp", label: "Whatsapp" },
  { value: "messenger", label: "Messenger" },
  { value: "instagram", label: "Instagram" },
  { value: "gmail", label: "Gmail" },
  { value: "mailbari", label: "MailBari" },
  { value: "website", label: "Website" },
];

const FILTERS = ["Service", "Stage", "Assigned to"] as const;

const COLUMNS = [
  "Contact",
  "Channel",
  "Last message",
  "Company",
  "Service",
  "Stage",
  "Budget (৳)",
  "Assigned to",
  "Actions",
];

const PER_PAGE_OPTIONS = [8, 16, 24];
const TOTAL_PAGES = 5;

const formatBudget = (amount: number) => amount.toLocaleString("en-IN");

interface LeadsTableProps {
  leads: Lead[];
}

export default function LeadsTable({ leads }: LeadsTableProps) {
  const [activeTab, setActiveTab] = useState<ChannelTab>("all");
  const [query, setQuery] = useState("");
  const [perPage, setPerPage] = useState(PER_PAGE_OPTIONS[0]);
  const [page, setPage] = useState(1);

  const visibleLeads = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads
      .filter((lead) => activeTab === "all" || lead.channel === activeTab)
      .filter(
        (lead) =>
          !q ||
          lead.contact.name.toLowerCase().includes(q) ||
          lead.company.name.toLowerCase().includes(q) ||
          lead.contact.phone.replace(/\s/g, "").includes(q.replace(/\s/g, "")),
      )
      .slice(0, perPage);
  }, [leads, activeTab, query, perPage]);

  return (
    <section className="rounded-2xl border border-stroke bg-white p-4">
      {/* Channel tabs */}
      <div
        role="tablist"
        aria-label="Filter by channel"
        className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-surface-muted p-1.5"
      >
        {TABS.map((tab) => {
          const isActive = tab.value === activeTab;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.value)}
              className={`text-body-16 shrink-0 rounded-full px-4 py-1 transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                isActive
                  ? "bg-white shadow-[0_1px_2px_rgba(17,36,32,0.06)]"
                  : "hover:bg-white/60"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Search + filters */}
      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <label className="flex h-10 w-full items-center gap-2 rounded-lg border border-stroke px-3 focus-within:border-brand lg:w-80">
          <Search className="size-4 shrink-0 text-subtext" strokeWidth={1.75} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search here.."
            aria-label="Search leads"
            className="text-body-16 w-full min-w-0 bg-transparent outline-none placeholder:text-subtext"
          />
        </label>

        <div className="flex flex-wrap items-center gap-4">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              className="text-body-16 flex h-10 items-center gap-3 rounded-lg border border-stroke px-4 text-subtext hover:bg-surface"
            >
              {filter}
              <ChevronDown className="size-4" strokeWidth={1.75} />
            </button>
          ))}
          <button
            type="button"
            className="text-body-16 flex h-10 items-center gap-2 rounded-lg border border-stroke px-4 hover:bg-surface"
          >
            <ArrowDownWideNarrow className="size-[18px]" strokeWidth={1.5} />
            Most recent
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[1000px] border-collapse text-left">
          <thead>
            <tr className="border-b border-stroke">
              {COLUMNS.map((col) => (
                <th
                  key={col}
                  scope="col"
                  className={`text-body-16 px-2 pb-3 whitespace-nowrap ${
                    col === "Actions" ? "text-center" : ""
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {visibleLeads.map((lead) => (
              <tr key={lead.id} className="border-b border-stroke transition-colors hover:bg-surface">
                {/* Contact */}
                <td className="px-2 py-4">
                  <div className="flex items-center gap-3">
                    <Image
                      src={lead.contact.avatar}
                      alt={lead.contact.name}
                      width={36}
                      height={36}
                      className="size-9 shrink-0 rounded-md object-cover"
                    />
                    <div className="whitespace-nowrap">
                      <p className="text-body-16">{lead.contact.name}</p>
                      <p className="text-body-16">{lead.contact.phone}</p>
                    </div>
                  </div>
                </td>

                {/* Channel */}
                <td className="px-2 py-4">
                  <ChannelIcon channel={lead.channel} />
                </td>

                {/* Last message */}
                <td className="max-w-[160px] px-2 py-4">
                  <p
                    title={lead.lastMessage.text}
                    className={`text-body-16 truncate ${
                      lead.lastMessage.unread ? "text-primary" : "text-subtext"
                    }`}
                  >
                    {lead.lastMessage.text}
                  </p>
                  <p className="text-body-14 mt-0.5 whitespace-nowrap">{lead.lastMessage.time}</p>
                </td>

                {/* Company */}
                <td className="px-2 py-4 whitespace-nowrap">
                  <a
                    href={lead.company.url}
                    className="text-body-16 text-brand underline decoration-1 underline-offset-[3px] hover:opacity-80"
                  >
                    {lead.company.name}
                  </a>
                </td>

                <td className="text-body-16 px-2 py-4 whitespace-nowrap">
                  {lead.service}
                </td>
                <td className="text-body-16 px-2 py-4 whitespace-nowrap">
                  {lead.stage}
                </td>
                <td className="text-body-16 px-2 py-4 whitespace-nowrap tabular-nums">
                  {formatBudget(lead.budget)}
                </td>

                {/* Assigned to */}
                <td className="px-2 py-4">
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <Image
                      src={lead.assignedTo.avatar}
                      alt=""
                      width={24}
                      height={24}
                      className="size-6 rounded-full object-cover"
                    />
                    <span className="text-body-16">{lead.assignedTo.name}</span>
                  </div>
                </td>

                {/* Actions */}
                <td className="px-2 py-4 text-center">
                  <button
                    type="button"
                    aria-label={`Actions for ${lead.contact.name}`}
                    className="inline-grid size-8 place-items-center rounded-lg border border-stroke hover:bg-surface"
                  >
                    <EllipsisVertical className="size-4" strokeWidth={2} />
                  </button>
                </td>
              </tr>
            ))}

            {visibleLeads.length === 0 && (
              <tr>
                <td colSpan={COLUMNS.length} className="text-body-14 py-12 text-center">
                  No leads found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer: per page + pagination */}
      <div className="mt-5 flex flex-col gap-4 px-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="text-body-16 text-subtext">Show</span>
          <div className="relative">
            <select
              value={perPage}
              onChange={(e) => {
                setPerPage(Number(e.target.value));
                setPage(1);
              }}
              aria-label="Rows per page"
              className="text-body-16 h-8 cursor-pointer appearance-none rounded-lg border border-stroke bg-white pr-7 pl-2.5 outline-none"
            >
              {PER_PAGE_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-2 size-3.5 -translate-y-1/2"
              strokeWidth={2}
            />
          </div>
          <span className="text-body-16 text-subtext">Per Page</span>
        </div>

        <nav aria-label="Pagination" className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous page"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="grid size-8 place-items-center rounded-lg hover:bg-surface disabled:opacity-40"
          >
            <ChevronLeft className="size-4" strokeWidth={2} />
          </button>
          {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-current={n === page ? "page" : undefined}
              onClick={() => setPage(n)}
              className={`text-body-16 grid size-8 place-items-center rounded-lg border transition-colors ${
                n === page
                  ? "border-transparent bg-brand text-white"
                  : "border-stroke hover:bg-surface"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            aria-label="Next page"
            disabled={page === TOTAL_PAGES}
            onClick={() => setPage((p) => Math.min(TOTAL_PAGES, p + 1))}
            className="grid size-8 place-items-center rounded-lg border border-stroke hover:bg-surface disabled:opacity-40"
          >
            <ChevronRight className="size-4" strokeWidth={2} />
          </button>
        </nav>
      </div>
    </section>
  );
}
