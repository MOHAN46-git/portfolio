import { z } from "zod";

export const educationEntrySchema = z.object({
  degree: z.string().min(1),
  school: z.string().min(1),
  startYear: z.string().min(1),
  endYear: z.string().min(1),
  grade: z.string().optional(),
});

export type EducationEntry = z.infer<typeof educationEntrySchema>;

const rawEducation: EducationEntry[] = [
  {
    degree: "CBBP 4.0, Computer Software Engineering",
    school: "NxtWave",
    startYear: "2025",
    endYear: "2027",
  },
  {
    degree: "Bachelor of Science, Computer Science",
    school: "Nazareth College of Arts and Science",
    startYear: "2024",
    endYear: "2027",
  },
];

export const education = z.array(educationEntrySchema).parse(rawEducation);
