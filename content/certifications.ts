import { z } from "zod";

export const certificationSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  issuer: z.string().optional(),
  date: z.string().optional(),
  credentialUrl: z.string().url().optional(),
  /** Put your PDF or image in public/certificates/ and reference it as /certificates/your-file.pdf */
  file: z.string().optional(),
});

export type Certification = z.infer<typeof certificationSchema>;

const rawCertifications: Certification[] = [
  {
    id: "internship-certificate",
    title: "Internship Certificate",
    file: "/certificates/MOHANAPRIYAN_K_Internship_Certificate.pdf",
  },
  {
    id: "certificate-2026-10-17",
    title: "Certificate",
    date: "Oct 2026",
    file: "/certificates/Screenshot 2026-10-17 164105.png",
  },
  {
    id: "automate-n8n",
    title: "Automate everything with n8n",
  },
  {
    id: "devops-sre-cloud",
    title: "DevOps vs. SRE vs. Cloud Engineer vs. Platform Engineer",
  },
  {
    id: "community-meetup",
    title: "Community Meetup",
  },
  {
    id: "responsive-web-dev",
    title: "Responsive Web Development",
  },
  {
    id: "static-web-dev",
    title: "Static Web Development",
  },
];

export const certifications = z
  .array(certificationSchema)
  .parse(rawCertifications);
