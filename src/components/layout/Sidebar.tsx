import Link from "next/link";
import {
  BriefcaseBusiness,
  CalendarDays,
  CreditCard,
  FolderOpen,
  HandCoins,
  Inbox,
  LayoutDashboard,
  MessagesSquare,
  NotebookPen,
  Plug,
  ReceiptText,
  Search,
  Settings,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { SyncbariLogo } from "@/components/icons/brand-icons";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: "Main",
    items: [
      { label: "Dashboard", href: "#", icon: LayoutDashboard },
      { label: "Inbox", href: "#", icon: Inbox },
      { label: "Conversation list", href: "#", icon: MessagesSquare },
      { label: "Leads", href: "/", icon: Plug },
      { label: "Clients", href: "#", icon: UsersRound },
      { label: "Projects", href: "#", icon: FolderOpen },
      { label: "Tasks", href: "#", icon: NotebookPen },
      { label: "Calendar", href: "#", icon: CalendarDays },
    ],
  },
  {
    title: "Works",
    items: [
      { label: "Portfolio", href: "#", icon: BriefcaseBusiness },
      { label: "Invoices", href: "#", icon: ReceiptText },
      { label: "Payment", href: "#", icon: HandCoins },
      { label: "Billing", href: "#", icon: CreditCard },
    ],
  },
  {
    title: "Adminstration",
    items: [
      { label: "Team", href: "#", icon: UsersRound },
      { label: "Settings", href: "#", icon: Settings },
      { label: "Profile", href: "#", icon: UserRound },
    ],
  },
];

interface SidebarProps {
  activeLabel: string;
}

export default function Sidebar({ activeLabel }: SidebarProps) {
  return (
    <aside className="flex h-full w-60 shrink-0 flex-col">
      {/* Logo */}
      <div className="flex h-[72px] items-center gap-2 border-b border-stroke px-4">
        <SyncbariLogo className="size-7" />
        <span className="text-[28px] leading-none font-medium tracking-[-0.02em] text-primary">
          syncbari
        </span>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-5 pb-6">
        {/* Search */}
        <label className="flex h-10 items-center gap-2 rounded-lg border border-stroke bg-white px-3 focus-within:border-brand">
          <Search className="size-4 shrink-0 text-subtext" strokeWidth={1.75} />
          <input
            type="search"
            placeholder="Search here.."
            className="text-body-14 w-full min-w-0 bg-transparent outline-none placeholder:text-subtext"
          />
          <span className="flex shrink-0 items-center gap-1">
            <kbd className="text-body-14 grid h-5 min-w-5 place-items-center rounded bg-surface-muted px-1">
              ⌘
            </kbd>
            <kbd className="text-body-14 grid h-5 min-w-5 place-items-center rounded bg-surface-muted px-1">
              F
            </kbd>
          </span>
        </label>

        {/* Navigation */}
        <nav className="mt-6 flex flex-col gap-6">
          {NAV_SECTIONS.map((section) => (
            <div key={section.title}>
              <p className="text-body-medium-14 mb-2 uppercase">{section.title}</p>
              <ul className="flex flex-col gap-0.5">
                {section.items.map(({ label, href, icon: Icon }) => {
                  const isActive = label === activeLabel;
                  return (
                    <li key={label}>
                      <Link
                        href={href}
                        aria-current={isActive ? "page" : undefined}
                        className={`text-body-16 flex h-10 items-center gap-2.5 rounded-lg border px-3 transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                          isActive
                            ? "border-stroke bg-white shadow-[0_1px_2px_rgba(17,36,32,0.04)]"
                            : "border-transparent hover:bg-white/70"
                        }`}
                      >
                        <Icon className="size-[18px] shrink-0" strokeWidth={1.5} />
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
