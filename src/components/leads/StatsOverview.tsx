import {
  ArrowDown,
  ArrowUp,
  ChartColumn,
  MessageSquareText,
  Plug,
  SquareX,
  UserRoundPlus,
  type LucideIcon,
} from "lucide-react";

interface Stat {
  label: string;
  value: string;
  change: number;
  trend: "up" | "down";
  period: string;
  icon: LucideIcon;
  /** Tailwind gradient classes for the icon badge */
  gradient: string;
}

const STATS: Stat[] = [
  {
    label: "All Conversation",
    value: "128",
    change: 18,
    trend: "down",
    period: "vs last month",
    icon: MessageSquareText,
    gradient: "from-[#C084FC] to-[#7C3AED]",
  },
  {
    label: "",
    value: "86",
    change: 18,
    trend: "up",
    period: "vs last month",
    icon: Plug,
    gradient: "from-[#FDBA74] to-[#F59E0B]",
  },
  {
    label: "New Lead",
    value: "24",
    change: 18,
    trend: "up",
    period: "vs Yesterday",
    icon: UserRoundPlus,
    gradient: "from-[#FF8A65] to-[#F04438]",
  },
  {
    label: "Inactive Lead",
    value: "24",
    change: 18,
    trend: "up",
    period: "vs Yesterday",
    icon: SquareX,
    gradient: "from-[#7DD3FC] to-[#0284C7]",
  },
  {
    label: "Conversion Rate",
    value: "12%",
    change: 9,
    trend: "up",
    period: "vs last month",
    icon: ChartColumn,
    gradient: "from-[#FCD34D] to-[#D97706]",
  },
];

export default function StatsOverview() {
  return (
    <section
      aria-label="Leads overview"
      className="grid grid-cols-1 rounded-2xl border border-stroke bg-white sm:grid-cols-2 xl:grid-cols-5"
    >
      {STATS.map((stat, index) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trend === "up" ? ArrowUp : ArrowDown;
        const trendColor = stat.trend === "up" ? "text-success" : "text-error";

        return (
          <article key={index} className="relative px-5 py-4">
            {/* vertical divider between cards on desktop */}
            {index > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-6 bottom-6 left-0 hidden w-px bg-stroke xl:block"
              />
            )}

            <div className="flex h-9 items-center gap-2.5">
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br shadow-[inset_0_-2px_4px_rgba(0,0,0,0.12)] ${stat.gradient}`}
              >
                <Icon className="size-[18px] text-white" strokeWidth={2} />
              </span>
              {stat.label && <h3 className="text-body-16 text-subtext">{stat.label}</h3>}
            </div>

            <p className="text-body-24 mt-4">{stat.value}</p>

            <p className="text-body-14 mt-2 flex items-center gap-1.5">
              <span className={`flex items-center gap-1 ${trendColor}`}>
                <TrendIcon className="size-3.5" strokeWidth={2} />
                {stat.change}%
              </span>
              <span>{stat.period}</span>
            </p>
          </article>
        );
      })}
    </section>
  );
}
