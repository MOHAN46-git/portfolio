import { z } from "zod";

export const contactSchema = z.object({
  email: z.string().email().optional(),
  whatsapp: z.string().optional(),
  linkedin: z.string().url().optional(),
  github: z.string().url().optional(),
  x: z.string().url().optional(),
  peerlist: z.string().url().optional(),
  reddit: z.string().url().optional(),
});

export type Contact = z.infer<typeof contactSchema>;

const rawContact: Contact = {
  email: "mohanmohan200405@gmail.com",
  whatsapp: "+916381628028",
  linkedin: "https://www.linkedin.com/in/mohanapriyan4506",
  github: "https://github.com/MOHAN46-git",
  x: "https://x.com/Mohan040506",
  peerlist: "https://peerlist.io/mohanariyan",
  reddit: "https://www.reddit.com/user/Mohanapriyan4506/",
};

export const contact = contactSchema.parse(rawContact);
