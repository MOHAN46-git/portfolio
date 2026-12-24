import { z } from "zod";

export const marqueeSchema = z.array(z.string().min(1));

const rawMarquee = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Firebase",
  "Flutter",
  "Generative AI",
  "n8n Automation",
  "Figma",
  "Git & GitHub",
  "UI/UX Design",
];

export const marqueeItems = marqueeSchema.parse(rawMarquee);
