import { z } from "zod";

export const processStepSchema = z.object({
  number: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
});

export type ProcessStep = z.infer<typeof processStepSchema>;

const rawProcessSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Frame the boundary",
    description:
      "Separate what belongs in deterministic code from what actually benefits from an LLM.",
  },
  {
    number: "02",
    title: "Define the contract",
    description:
      "Write strict input/output schemas and tool permissions before writing prompts.",
  },
  {
    number: "03",
    title: "Build the eval first",
    description:
      "Assemble representative test cases—including failure modes—to measure progress objectively.",
  },
  {
    number: "04",
    title: "Observe every step",
    description:
      "Trace tool calls, latency, retries, and abstentions so failures are debuggable.",
  },
  {
    number: "05",
    title: "Ship with fallbacks",
    description:
      "Gracefully degrade to human review or static fallbacks when confidence drops.",
  },
];

export const processSteps = z.array(processStepSchema).parse(rawProcessSteps);
