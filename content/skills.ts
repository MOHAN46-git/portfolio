import { z } from "zod";

export const skillGroupSchema = z.object({
  name: z.string().min(1),
  items: z.array(z.string().min(1)),
});

export type SkillGroup = z.infer<typeof skillGroupSchema>;

const rawSkillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Bootstrap",
      "Flutter",
      "Responsive Design",
      "UI/UX Design",
    ],
  },
  {
    name: "Backend & Data",
    items: ["Firebase", "Git", "GitHub", "Full Stack Development", "MERN Stack"],
  },
  {
    name: "AI & Automation",
    items: [
      "Generative AI",
      "AI-Assisted Development",
      "n8n Automation",
      "Automation Workflows",
      "Figma",
      "Project Management",
    ],
  },
];

export const skillGroups = z.array(skillGroupSchema).parse(rawSkillGroups);
