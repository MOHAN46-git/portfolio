import { z } from "zod";

export const principleSchema = z.object({
  number: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
});

export type Principle = z.infer<typeof principleSchema>;

const rawPrinciples: Principle[] = [
  {
    number: "01",
    title: "Practical first",
    description:
      "I build software around real student and team workflows—clarity and reliability before novelty.",
  },
  {
    number: "02",
    title: "Structured systems",
    description:
      "Clean schemas, clear boundaries, and predictable state make apps easy to extend and debug.",
  },
  {
    number: "03",
    title: "Ship & iterate",
    description:
      "Start with a working vertical slice, gather real feedback, and tighten every interaction.",
  },
];

export const principles = z.array(principleSchema).parse(rawPrinciples);
