export type Channel = "whatsapp" | "messenger" | "instagram" | "gmail" | "mailbari" | "website";

export type Stage =
  | "New lead"
  | "Qualified"
  | "Proposal sent"
  | "Negotiation"
  | "Follow up"
  | "Lost"
  | "Blocked";

export type Service = "Design" | "Marketing" | "Technical" | "Development";

export interface Person {
  name: string;
  avatar: string;
}

export interface Lead {
  id: string;
  contact: Person & { phone: string };
  channel: Channel;
  lastMessage: {
    text: string;
    time: string;
    unread: boolean;
  };
  company: {
    name: string;
    url: string;
  };
  service: Service;
  stage: Stage;
  /** Budget in BDT */
  budget: number;
  assignedTo: Person;
}
