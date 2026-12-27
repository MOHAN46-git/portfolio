import { z } from "zod";

export const toolkitGroupSchema = z.object({
  name: z.string().min(1),
  items: z.array(z.string().min(1)),
});

export type ToolkitGroup = z.infer<typeof toolkitGroupSchema>;

const rawToolkit: ToolkitGroup[] = [
  {
    name: "AI & Agents",
    items: ["Generative AI", "AI-Assisted Dev", "Prompt Design", "Evaluations"],
  },
  {
    name: "Backend & Data",
    items: ["Firebase", "Realtime DB", "Auth", "REST APIs"],
  },
  {
    name: "Frontend",
    items: ["Next.js", "React.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    name: "Automation",
    items: ["n8n Workflows", "Webhooks", "Task Pipelines"],
  },
  {
    name: "Mobile",
    items: ["Responsive Design", "Mobile-First UI"],
  },
  {
    name: "Design & Delivery",
    items: ["Figma", "UI/UX Design", "Git", "GitHub", "Project Management"],
  },
];

export const toolkitGroups = z.array(toolkitGroupSchema).parse(rawToolkit);
