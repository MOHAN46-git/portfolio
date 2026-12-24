import { z } from "zod";

export const experienceEntrySchema = z.object({
  id: z.string().min(1),
  year: z.string().min(1),
  role: z.string().min(1),
  company: z.string().min(1),
  period: z.string().min(1),
  summary: z.string().min(1),
  highlights: z.array(z.string().min(1)),
  metric: z
    .object({
      value: z.number(),
      suffix: z.string().optional(),
      label: z.string().min(1),
    })
    .optional(),
});

export type ExperienceEntry = z.infer<typeof experienceEntrySchema>;

const rawExperience: ExperienceEntry[] = [
  {
    id: "codomax-genai-2026",
    year: "2026",
    role: "Generative AI Intern",
    company: "Codomax Digital Solutions",
    period: "Oct 2026",
    summary: "Generative AI internship based in Chennai, Tamil Nadu, India.",
    highlights: ["Applied generative AI and automation workflows."],
  },
  {
    id: "top-tech-react-2026",
    year: "2026",
    role: "React Web Developer Intern",
    company: "Top Tech Developers",
    period: "May 2026 — Jun 2026",
    summary:
      "Built responsive, modern web applications using React.js and frontend technologies.",
    highlights: [
      "Developed dynamic UI components and responsive interfaces.",
      "Delivered a personal project using React.js, JavaScript, HTML, CSS, and Git/GitHub.",
    ],
    metric: { value: 2, suffix: " mo", label: "Internship" },
  },
  {
    id: "unified-mentor-2026",
    year: "2026",
    role: "Frontend Developer Intern",
    company: "Unified Mentor Private Limited",
    period: "Jan 2026 — Mar 2026",
    summary:
      "Completed a 3-month structured internship combining training with remote project-based frontend work.",
    highlights: [
      "Contributed to 4 real-time remote frontend projects.",
      "Built reusable, accessible, mobile-first components.",
    ],
    metric: { value: 4, suffix: "", label: "Projects" },
  },
  {
    id: "nxtwave-2025",
    year: "2025",
    role: "Computer Software Engineering (CBBP 4.0)",
    company: "NxtWave",
    period: "Apr 2025 — Present",
    summary:
      "Building full-stack engineering foundations alongside B.Sc. Computer Science.",
    highlights: [
      "Completed Responsive & Static Web Development certifications.",
      "Explored n8n automation workflows and AI-assisted development.",
    ],
    metric: { value: 5, suffix: "+", label: "Certifications" },
  },
];

export const experience = z.array(experienceEntrySchema).parse(rawExperience);
