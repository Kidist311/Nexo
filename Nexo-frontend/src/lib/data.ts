import type { Item, Role, Submission } from "./types";

export const problems: Item[] = [
  {
    id: 1,
    title: "Bridging the rural healthcare gap",
    description:
      "Millions in rural communities lack access to timely healthcare. How can technology bring essential care closer to home?",
    category: "Healthcare",
    tags: ["Health equity", "Rural communities"],
    source: "Global Health Initiative",
    color: "bg-rose-50 text-rose-700",
  },
  {
    id: 2,
    title: "Better market information for small farmers",
    description:
      "Small-scale farmers struggle to find reliable market prices, making it harder to earn a fair return on their harvest.",
    category: "Agriculture",
    tags: ["Market access", "Sustainability"],
    source: "AgriConnect Foundation",
    color: "bg-amber-50 text-amber-800",
  },
  {
    id: 3,
    title: "Making campus resources easier to discover",
    description:
      "Students miss out on academic resources, funding, and learning opportunities hidden across disconnected systems.",
    category: "Education",
    tags: ["Student experience", "Accessibility"],
    source: "University Innovation Lab",
    color: "bg-indigo-50 text-indigo-700",
  },
  {
    id: 4,
    title: "Giving surplus food a second chance",
    description:
      "Connect local food businesses with community organizations to reduce waste and improve access to nutritious meals.",
    category: "Environment",
    tags: ["Food waste", "Community"],
    source: "Community Action Network",
    color: "bg-emerald-50 text-emerald-800",
  },
  {
    id: 5,
    title: "Transparent pricing for community transport",
    description:
      "Commuters in underserved neighbourhoods need dependable, affordable transport information they can actually use.",
    category: "Transportation",
    tags: ["Mobility", "Affordability"],
    source: "City Futures Lab",
    color: "bg-sky-50 text-sky-800",
  },
  {
    id: 6,
    title: "Financial literacy for first-time entrepreneurs",
    description:
      "Early-stage founders often lack plain-language guidance on budgeting, credit, and responsible borrowing.",
    category: "Finance",
    tags: ["Financial inclusion", "Education"],
    source: "Open Finance Collective",
    color: "bg-violet-50 text-violet-800",
  },
];

export const projects: Item[] = [
  {
    id: 11,
    title: "CareLink — healthcare without barriers",
    description:
      "A community-first platform connecting rural patients with accessible healthcare information and local services.",
    category: "Healthcare",
    tags: ["React", "Node.js", "UI/UX"],
    source: "Sarah Chen",
    color: "bg-rose-50 text-rose-700",
  },
  {
    id: 12,
    title: "HarvestHub",
    description:
      "Helping small farmers make confident decisions with transparent, up-to-date market information.",
    category: "Agriculture",
    tags: ["Python", "React", "PostgreSQL"],
    source: "James Wilson",
    color: "bg-amber-50 text-amber-800",
  },
  {
    id: 13,
    title: "OpenCampus",
    description:
      "One place for every student to discover campus resources, scholarships, and opportunities.",
    category: "Education",
    tags: ["Next.js", "TypeScript", "Figma"],
    source: "Priya Patel",
    color: "bg-indigo-50 text-indigo-700",
  },
];

export interface Person {
  name: string;
  role: string;
  initials: string;
  skills: string[];
  color: string;
  bio: string;
  interest: string;
  experience: string;
}

export const people: Person[] = [
  {
    name: "Sarah Chen",
    role: "Frontend developer & design thinker",
    initials: "SC",
    skills: ["React", "TypeScript", "UI/UX"],
    color: "bg-[#efe8da]",
    bio: "Building accessible experiences that make a positive difference.",
    interest: "Healthcare · Education",
    experience: "Intermediate",
  },
  {
    name: "Marcus Johnson",
    role: "Backend developer",
    initials: "MJ",
    skills: ["Python", "Node.js", "AWS"],
    color: "bg-[#dde9ed]",
    bio: "Turning complex challenges into simple, scalable solutions.",
    interest: "Environment · Community Development",
    experience: "Experienced",
  },
  {
    name: "Priya Patel",
    role: "Full-stack developer",
    initials: "PP",
    skills: ["Next.js", "React", "PostgreSQL"],
    color: "bg-[#ece3f2]",
    bio: "Curious builder, open-source enthusiast, and lifelong learner.",
    interest: "Education · Technology",
    experience: "Intermediate",
  },
];

export const challenges: Item[] = [
  {
    id: 21,
    title: "Build for a better tomorrow",
    description:
      "A global innovation challenge for technology that creates measurable social impact.",
    category: "Social impact",
    tags: ["Open to everyone", "Online"],
    source: "Google Developer Groups",
    color: "bg-emerald-50 text-emerald-800",
  },
  {
    id: 22,
    title: "Climate Innovation Hackathon",
    description:
      "Bring your ideas to life alongside developers working toward a more sustainable planet.",
    category: "Environment",
    tags: ["Students & developers", "Hybrid"],
    source: "Climate Collective",
    color: "bg-amber-50 text-amber-800",
  },
];

export const categories = [
  "Healthcare",
  "Education",
  "Agriculture",
  "Environment",
  "Finance",
  "Transportation",
  "Community Development",
  "Technology",
];

export const interestOptions = [...categories, "Other"];

export const developmentGoals = [
  "Learn New Technologies",
  "Build Portfolio Projects",
  "Participate in Hackathons",
  "Gain Practical Experience",
  "Find Collaborators",
  "Explore Real-World Problems",
];

export const contributorTypes = [
  "Individual",
  "Business",
  "Startup",
  "University",
  "NGO",
  "Community",
  "Other Organization",
] as const;

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}

export const developerNav: NavItem[] = [
  { label: "Dashboard", path: "/developer/dashboard", icon: "grid" },
  { label: "Discover Problems", path: "/developer/problems", icon: "bulb" },
  { label: "Explore Projects", path: "/developer/projects", icon: "folder" },
  { label: "Challenges & Hackathons", path: "/developer/challenges", icon: "trophy" },
  { label: "Discover Developers", path: "/developer/developers", icon: "users" },
  { label: "My Teams", path: "/developer/teams", icon: "users" },
  { label: "Saved Items", path: "/developer/saved", icon: "bookmark" },
  { label: "Notifications", path: "/developer/notifications", icon: "bell" },
  { label: "My Profile", path: "/developer/profile", icon: "user" },
  { label: "Settings", path: "/developer/settings", icon: "settings" },
];

export const contributorNav: NavItem[] = [
  { label: "Dashboard", path: "/contributor/dashboard", icon: "grid" },
  { label: "Submit a Problem", path: "/contributor/submit-problem", icon: "plus" },
  { label: "My Submissions", path: "/contributor/submissions", icon: "folder" },
  { label: "Developer Interest", path: "/contributor/developer-interest", icon: "users" },
  { label: "Notifications", path: "/contributor/notifications", icon: "bell" },
  { label: "My Profile", path: "/contributor/profile", icon: "user" },
  { label: "Settings", path: "/contributor/settings", icon: "settings" },
];

export const adminNav: NavItem[] = [
  { label: "Admin Overview", path: "/admin/overview", icon: "grid" },
  { label: "Users", path: "/admin/users", icon: "users" },
  { label: "Problem Submissions", path: "/admin/submissions", icon: "folder" },
  { label: "Projects", path: "/admin/projects", icon: "folder" },
  { label: "Challenges", path: "/admin/challenges", icon: "trophy" },
  { label: "Reports", path: "/admin/reports", icon: "book" },
  { label: "Categories", path: "/admin/categories", icon: "bookmark" },
  { label: "Activity Logs", path: "/admin/activity", icon: "clock" },
  { label: "Settings", path: "/admin/settings", icon: "settings" },
];

export const navigationByRole: Record<Role, NavItem[]> = {
  DEVELOPER: developerNav,
  CONTRIBUTOR: contributorNav,
  ADMIN: adminNav,
};

export const dashboardByRole: Record<Role, string> = {
  DEVELOPER: "/developer/dashboard",
  CONTRIBUTOR: "/contributor/dashboard",
  ADMIN: "/admin/overview",
};

export interface AppNotification {
  id: number;
  title: string;
  detail: string;
  time: string;
  icon: string;
  target?: string;
}

export const developerNotifications: AppNotification[] = [
  {
    id: 1,
    title: "Join request accepted",
    detail: "HarvestHub invited you to join their team as a frontend developer.",
    time: "Today · 09:24",
    icon: "check",
    target: "/developer/teams",
  },
  {
    id: 2,
    title: "Team invitation received",
    detail: "OpenCampus would like you to help build their resource directory.",
    time: "Yesterday · 16:40",
    icon: "users",
    target: "/developer/teams",
  },
  {
    id: 3,
    title: "New project recommendation",
    detail: "CareLink matches your interests in healthcare and React.",
    time: "Yesterday · 11:05",
    icon: "spark",
    target: "/developer/projects",
  },
  {
    id: 4,
    title: "New developer match",
    detail: "Priya Patel has complementary skills and shared interests.",
    time: "2 days ago",
    icon: "users",
    target: "/developer/developers",
  },
  {
    id: 5,
    title: "Project recruitment update",
    detail: "Climate Innovation Hackathon is still recruiting developers.",
    time: "3 days ago",
    icon: "trophy",
    target: "/developer/challenges",
  },
];

export const contributorNotifications: AppNotification[] = [
  {
    id: 1,
    title: "Problem submission received",
    detail: "Your draft “Neighbourhood safety map” was saved successfully.",
    time: "Today · 08:10",
    icon: "folder",
    target: "/contributor/submissions",
  },
  {
    id: 2,
    title: "Problem approved",
    detail: "“Rural clinic appointment gaps” is now visible to developers.",
    time: "Yesterday · 14:22",
    icon: "check",
    target: "/contributor/submissions",
  },
  {
    id: 3,
    title: "Changes requested",
    detail: "A reviewer asked for more context on “Campus resource discovery”.",
    time: "2 days ago",
    icon: "bulb",
    target: "/contributor/submissions",
  },
  {
    id: 4,
    title: "Problem rejected",
    detail: "“Food waste redistribution” needs stronger supporting evidence.",
    time: "4 days ago",
    icon: "close",
    target: "/contributor/submissions",
  },
  {
    id: 5,
    title: "Developer interest received",
    detail: "Emily Rodriguez expressed interest in one of your approved problems.",
    time: "5 days ago",
    icon: "users",
    target: "/contributor/developer-interest",
  },
];

export function notificationsForRole(role: Role): AppNotification[] {
  if (role === "CONTRIBUTOR") return contributorNotifications;
  if (role === "ADMIN") return developerNotifications;
  return developerNotifications;
}

export const seedContributorSubmissions: Submission[] = [
  {
    id: 101,
    title: "Rural clinic appointment gaps",
    description:
      "Patients in remote communities cannot reliably find or book appointments at nearby clinics.",
    category: "Healthcare",
    date: "Sep 12, 2026",
    status: "Approved",
    domain: "Public health",
    stakeholders: "Rural patients, clinic staff, local health workers",
  },
  {
    id: 102,
    title: "Farm price transparency",
    description:
      "Small farmers need trustworthy, local price information before taking produce to market.",
    category: "Agriculture",
    date: "Oct 03, 2026",
    status: "Pending Review",
    domain: "Agriculture",
    stakeholders: "Smallholder farmers, market unions",
  },
  {
    id: 103,
    title: "Campus resource discovery",
    description:
      "Students cannot easily find scholarships, tutoring, and wellness resources across campus systems.",
    category: "Education",
    date: "Aug 21, 2026",
    status: "Changes Requested",
    feedback:
      "Please add supporting evidence about how many students are affected and describe the current workarounds.",
    domain: "Education",
    stakeholders: "Students, academic advisors",
  },
  {
    id: 104,
    title: "Food waste redistribution",
    description:
      "Local food businesses discard surplus stock while nearby community organisations face food insecurity.",
    category: "Environment",
    date: "Jul 09, 2026",
    status: "Rejected",
    feedback:
      "The submission needs clearer stakeholder research and a more specific description of the observed impact.",
    domain: "Sustainability",
    stakeholders: "Food businesses, community organisations",
  },
  {
    id: 105,
    title: "Neighbourhood safety map",
    description:
      "Residents want a shared, reliable way to report and understand local safety concerns.",
    category: "Community Development",
    date: "Nov 02, 2026",
    status: "Draft",
    domain: "Community",
    stakeholders: "Residents, community groups",
  },
];

export interface InterestedDeveloper {
  name: string;
  initials: string;
  color: string;
  skills: string[];
  experience: string;
  problem: string;
  note: string;
}

export const interestedDevelopers: InterestedDeveloper[] = [
  {
    name: "Emily Rodriguez",
    initials: "ER",
    color: "bg-[#f3e6dc]",
    skills: ["React", "TypeScript", "Figma"],
    experience: "Intermediate",
    problem: "Rural clinic appointment gaps",
    note: "I have worked on access-to-care projects and would love to explore this with you.",
  },
  {
    name: "David Okafor",
    initials: "DO",
    color: "bg-[#dde9ed]",
    skills: ["Python", "PostgreSQL", "AWS"],
    experience: "Experienced",
    problem: "Rural clinic appointment gaps",
    note: "Interested in building a reliable appointment directory for remote clinics.",
  },
  {
    name: "Priya Patel",
    initials: "PP",
    color: "bg-[#ece3f2]",
    skills: ["Next.js", "React", "Research"],
    experience: "Intermediate",
    problem: "Farm price transparency",
    note: "My last project involved farmer-facing tools. Happy to share what I learned.",
  },
];
