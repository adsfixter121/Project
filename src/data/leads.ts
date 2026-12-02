import type { Lead, Person } from "@/types/lead";

const portrait = (gender: "men" | "women", id: number) =>
  `https://randomuser.me/api/portraits/${gender}/${id}.jpg`;

const bayzid: Person = { name: "Bayzid khan", avatar: portrait("women", 65) };
const israt: Person = { name: "Israt Jahan", avatar: portrait("women", 65) };

const PHONE = "+880 1726512261";

export const leads: Lead[] = [
  {
    id: "1",
    contact: { name: "Tarikul Islam", phone: PHONE, avatar: portrait("men", 32) },
    channel: "whatsapp",
    lastMessage: { text: "Hi i’d like to know about your pricing", time: "Today, 10:30am", unread: true },
    company: { name: "Adsfixter LLC", url: "#" },
    service: "Design",
    stage: "New lead",
    budget: 4000000,
    assignedTo: bayzid,
  },
  {
    id: "2",
    contact: { name: "Paityn Dorwart", phone: PHONE, avatar: portrait("men", 85) },
    channel: "gmail",
    lastMessage: { text: "I want design service for my brand", time: "Today, 10:30am", unread: false },
    company: { name: "TechZayan inc", url: "#" },
    service: "Marketing",
    stage: "Qualified",
    budget: 20000,
    assignedTo: bayzid,
  },
  {
    id: "3",
    contact: { name: "Phillip Donin", phone: PHONE, avatar: portrait("women", 44) },
    channel: "mailbari",
    lastMessage: { text: "What about my project update?", time: "10 Aug, 10:30am", unread: true },
    company: { name: "Sitebari", url: "#" },
    service: "Technical",
    stage: "Proposal sent",
    budget: 156000,
    assignedTo: bayzid,
  },
  {
    id: "4",
    contact: { name: "Cooper Lubin", phone: PHONE, avatar: portrait("women", 79) },
    channel: "messenger",
    lastMessage: { text: "Are you available?", time: "10 Aug, 09:45am", unread: false },
    company: { name: "SyncBari", url: "#" },
    service: "Development",
    stage: "Negotiation",
    budget: 45000,
    assignedTo: israt,
  },
  {
    id: "5",
    contact: { name: "Giana Franci", phone: PHONE, avatar: portrait("men", 75) },
    channel: "whatsapp",
    lastMessage: { text: "I need help!", time: "10 Aug, 09:24am", unread: true },
    company: { name: "Mailbari", url: "#" },
    service: "Design",
    stage: "Follow up",
    budget: 50000,
    assignedTo: bayzid,
  },
  {
    id: "6",
    contact: { name: "Corey Bator", phone: PHONE, avatar: portrait("women", 68) },
    channel: "whatsapp",
    lastMessage: { text: "How are you bro?", time: "10 Aug, 08:08am", unread: false },
    company: { name: "Zohomail", url: "#" },
    service: "Technical",
    stage: "Lost",
    budget: 15000,
    assignedTo: israt,
  },
  {
    id: "7",
    contact: { name: "Desirae Arcand", phone: PHONE, avatar: portrait("men", 41) },
    channel: "whatsapp",
    lastMessage: { text: "Our team will knock you soon", time: "10 Aug, 07:48am", unread: false },
    company: { name: "Metabari", url: "#" },
    service: "Marketing",
    stage: "Blocked",
    budget: 2500,
    assignedTo: bayzid,
  },
  {
    id: "8",
    contact: { name: "Kaiya Torff", phone: PHONE, avatar: portrait("women", 90) },
    channel: "mailbari",
    lastMessage: { text: "When you will be free for a call?", time: "10 Aug, 06:34am", unread: false },
    company: { name: "CliqBari", url: "#" },
    service: "Marketing",
    stage: "New lead",
    budget: 6000,
    assignedTo: israt,
  },
];
