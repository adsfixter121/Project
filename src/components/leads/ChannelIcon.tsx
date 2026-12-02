import { Camera, Globe } from "lucide-react";
import {
  GmailIcon,
  MailbariIcon,
  MessengerIcon,
  WhatsappIcon,
} from "@/components/icons/brand-icons";
import type { Channel } from "@/types/lead";

const LABELS: Record<Channel, string> = {
  whatsapp: "WhatsApp",
  messenger: "Messenger",
  instagram: "Instagram",
  gmail: "Gmail",
  mailbari: "MailBari",
  website: "Website",
};

export default function ChannelIcon({ channel }: { channel: Channel }) {
  const label = LABELS[channel];

  switch (channel) {
    case "whatsapp":
      return <WhatsappIcon className="size-9" role="img" aria-label={label} />;
    case "messenger":
      return <MessengerIcon className="size-9" role="img" aria-label={label} />;
    default:
      return (
        <span
          role="img"
          aria-label={label}
          className="grid size-9 place-items-center rounded-full bg-surface-muted"
        >
          {channel === "gmail" && <GmailIcon className="size-5" />}
          {channel === "mailbari" && <MailbariIcon className="size-5" />}
          {channel === "instagram" && <Camera className="size-5 text-[#E1306C]" />}
          {channel === "website" && <Globe className="size-5 text-subtext" />}
        </span>
      );
  }
}

export { LABELS as CHANNEL_LABELS };
