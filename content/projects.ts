import { z } from "zod";

export const projectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  problem: z.string().min(1),
  role: z.string().min(1),
  approach: z.string().min(1),
  outcome: z.string().min(1),
  outcomeBadge: z.string().min(1),
  category: z.enum([
    "RAG",
    "Multi-agent",
    "Automation",
    "Computer Vision",
    "Chatbot",
    "Other",
  ]),
  tech: z.array(z.string().min(1)),
  skills: z
    .object({
      soft: z.array(z.string().min(1)).optional(),
      technical: z.array(z.string().min(1)).optional(),
      professional: z.array(z.string().min(1)).optional(),
    })
    .optional(),
  screenshots: z.array(
    z.object({
      path: z.string().min(1),
      alt: z.string().min(1),
    })
  ),
  links: z.object({
    live: z.string().url().optional(),
    github: z.string().url().optional(),
    caseStudy: z.string().url().optional(),
  }),
  featured: z.boolean(),
});

export type Project = z.infer<typeof projectSchema>;

const rawProjects: Project[] = [
  {
    id: "recircuit",
    title: "ReCircuit",
    summary:
      "Hardware reuse platform featuring a BOM feasibility engine, component scanner, handover ledger, and e-waste dashboard.",
    problem:
      "Reusable electronic components often end up as e-waste because teams lack fast BOM matching, component tracking, and verified handover records.",
    role: "Builder — product architecture, interface, and core workflow logic.",
    approach:
      "Built an integrated workflow combining a BOM feasibility engine, component scanner, handover ledger, and e-waste dashboard.",
    outcome:
      "Currently in active development as the flagship build.",
    outcomeBadge: "Building now",
    category: "Multi-agent",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    skills: {
      soft: ["Problem Solving", "Critical Thinking"],
      technical: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      professional: ["System Design", "Product Thinking"],
    },
    screenshots: [],
    links: {
      github: "https://github.com/MOHAN46-git/recircuit",
      live: "https://recircuit.example.com",
    },
    featured: true,
  },
  {
    id: "safepay",
    title: "SafePay",
    summary:
      "iQOO Hackathon 2026 submission—safety-first payment workflow designed for clarity, trust, and clear verification steps.",
    problem:
      "Users need transparent, friction-free checks before confirming sensitive financial actions.",
    role: "Developer & UI Designer — user flows, interface design, and prototyping.",
    approach:
      "Structured a step-by-step confirmation experience with clear status indicators and mobile-first layouts.",
    outcome:
      "Submitted to iQOO Hackathon 2026 as a working safety-first payment prototype.",
    outcomeBadge: "Hackathon",
    category: "Automation",
    tech: ["Web App", "UI/UX Design", "JavaScript", "Figma"],
    skills: {
      soft: ["User Empathy", "Communication"],
      technical: ["JavaScript", "UI/UX Design", "Figma"],
      professional: ["Prototyping", "Workflow Design"],
    },
    screenshots: [],
    links: {
      github: "https://github.com/MOHAN46-git/safepay",
      live: "https://safepay.example.com",
    },
    featured: true,
  },
  {
    id: "student-teacher-booking",
    title: "Student-Teacher Appointment System",
    summary:
      "Responsive web platform simplifying consultation scheduling and approvals between students and faculty.",
    problem:
      "Students and faculty had no streamlined way to allocate meeting slots, request consultations, and track approvals.",
    role: "Full Stack Web Developer — UI design, frontend, Firebase integration, and workflows.",
    approach:
      "Built mobile-first interfaces with HTML, CSS, JavaScript, and Bootstrap, backed by Firebase authentication and realtime data handling.",
    outcome:
      "Delivered a clean dashboard enabling teachers to manage slots and students to book consultations smoothly.",
    outcomeBadge: "Shipped",
    category: "Automation",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "Firebase", "Figma"],
    skills: {
      soft: ["Collaboration", "Time Management"],
      technical: ["HTML", "CSS", "JavaScript", "Bootstrap", "Firebase"],
      professional: ["Agile Execution", "UI Handoff"],
    },
    screenshots: [],
    links: {
      github: "https://github.com/MOHAN46-git/student-teacher-booking",
      live: "https://booking.example.com",
    },
    featured: true,
  },
  {
    id: "next-build-slot",
    title: "Next Build",
    summary:
      "Reserved slot for an upcoming case study—add details in content/projects.ts when ready.",
    problem:
      "Placeholder slot to keep the 4-row canvas layout balanced while the next project ships.",
    role: "TBD",
    approach: "TBD",
    outcome: "Coming soon.",
    outcomeBadge: "Slot open",
    category: "Other",
    tech: ["TBD"],
    screenshots: [],
    links: {},
    featured: false,
  },
];

export const projects = z.array(projectSchema).parse(rawProjects);
