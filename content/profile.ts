import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().min(1),
  monogram: z.string().min(1),
  role: z.string().min(1),
  pitch: z.string().min(1),
  summary: z.string().min(1),
  availability: z.enum(["open_to_work", "freelance", "not_available"]),
  location: z.string().optional(),
  email: z.string().email().optional(),
  github: z.string().url().optional(),
  linkedin: z.string().url().optional(),
  reddit: z.string().url().optional(),
  peerlist: z.string().url().optional(),
  x: z.string().url().optional(),
  resumeFile: z.string().optional(),
  nowStatus: z
    .object({
      label: z.string().min(1),
      project: z.string().min(1),
      description: z.string().min(1),
    })
    .optional(),
  heroMetrics: z.array(
    z.object({
      value: z.number(),
      suffix: z.string().optional(),
      label: z.string().min(1),
    })
  ),
  stats: z.array(
    z.object({
      value: z.number(),
      suffix: z.string().optional(),
      label: z.string().min(1),
    })
  ),
});

export type Profile = z.infer<typeof profileSchema>;

const rawProfile: Profile = {
  name: "MOHANAPRIYAN K",
  monogram: "MK",
  role: "Agentic AI Engineer",
  pitch: "Designing reliable multi-agent systems that move from prototype to production.",
  summary:
    "I am a Computer Science student passionate about building real-world digital products that solve practical problems for students and productivity-focused users. My journey into development started with curiosity and evolved into building responsive web and mobile applications using technologies like HTML, CSS, JavaScript, Bootstrap, Firebase, Flutter, and modern AI-assisted workflows. I enjoy transforming ideas into functional applications with clean UI, user-friendly experiences, and problem-solving approaches. I have worked on multiple student-focused systems including appointment booking platforms, finance management applications, academic tracking systems, and productivity tools.",
  availability: "open_to_work",
  location: "Chennai, TamilNadu, India",
  email: "mohanmohan200405@gmail.com",
  github: "https://github.com/MOHAN46-git",
  linkedin: "https://www.linkedin.com/in/mohanapriyan4506",
  x: "https://x.com/Mohan040506",
  peerlist: "https://peerlist.io/mohanariyan/resume",
  reddit: "https://www.reddit.com/user/Mohanapriyan4506/?screen_view_count=1",
  resumeFile: "/resume.pdf",
  nowStatus: {
    label: "NOW",
    project: "ReCircuit",
    description: "Building structured, reliable workflows on a live canvas.",
  },
  heroMetrics: [
    { value: 4, suffix: "+", label: "Projects built" },
    { value: 3, suffix: "", label: "Internships" },
    { value: 5, suffix: "+", label: "Certifications" },
  ],
  stats: [
    { value: 18, suffix: "+", label: "Agents shipped" },
    { value: 94, suffix: "%", label: "Eval pass rate" },
    { value: 4, suffix: "+", label: "Years building AI" },
  ],
};

export const profile = profileSchema.parse(rawProfile);

export const AVAILABILITY_LABELS: Record<Profile["availability"], string> = {
  open_to_work: "Open to work",
  freelance: "Available for freelance",
  not_available: "Currently unavailable",
};
