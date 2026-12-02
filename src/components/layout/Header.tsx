import Image from "next/image";
import { Bell, PanelLeft, Sun } from "lucide-react";

interface HeaderProps {
  userName: string;
  avatar: string;
  onToggleSidebar: () => void;
}

export default function Header({ userName, avatar, onToggleSidebar }: HeaderProps) {
  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-stroke px-5">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          className="grid size-8 place-items-center rounded-md text-primary hover:bg-surface-muted"
        >
          <PanelLeft className="size-6" strokeWidth={1.5} />
        </button>
        <h2 className="text-body-24 flex items-center gap-2">
          Good morning, {userName}!
          <Sun className="size-6 fill-[#FDB022] text-[#FDB022]" strokeWidth={2} />
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Notifications"
          className="grid size-9 place-items-center rounded-lg border border-stroke text-primary hover:bg-surface"
        >
          <Bell className="size-5" strokeWidth={1.5} />
        </button>
        <Image
          src={avatar}
          alt={userName}
          width={36}
          height={36}
          className="size-9 rounded-lg object-cover"
        />
      </div>
    </header>
  );
}
