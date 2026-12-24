import { z } from "zod";

export const mantraSchema = z.object({
  quote: z.string().min(1),
  attribution: z.string().optional(),
});

export type Mantra = z.infer<typeof mantraSchema>;

const rawMantra: Mantra = {
  quote:
    "Technology should simplify people's lives—quietly, reliably, and without friction.",
  attribution: "Mohanapriyan K",
};

export const mantra = mantraSchema.parse(rawMantra);
