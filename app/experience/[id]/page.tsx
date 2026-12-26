import Link from "next/link";
import { notFound } from "next/navigation";
import { experience } from "@/content/experience";
import { certifications } from "@/content/certifications";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export function generateStaticParams() {
  return experience.map((entry) => ({ id: entry.id }));
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = experience.find((item) => item.id === id);

  if (!entry) {
    notFound();
  }

  return (
    <div id="top" className="min-h-screen bg-bg text-text">
      <Navbar />

      <main className="mx-auto max-w-[1000px] px-6 pb-24 pt-28 md:px-12">
        <Link
          href="/#experience"
          className="inline-flex items-center text-xs font-medium text-muted transition-colors hover:text-text"
        >
          &larr; Back to timeline
        </Link>

        <div className="mt-8 rounded-card border border-accent/25 bg-surface p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-chip border border-accent/35 bg-bg px-3 py-0.5 text-xs font-medium text-accent tabular-nums">
              {entry.year}
            </span>
            <span className="text-xs text-muted tabular-nums">
              {entry.period}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl uppercase tracking-tight text-text md:text-5xl">
            {entry.role}
          </h1>
          <p className="mt-1 text-base font-medium text-muted">
            {entry.company}
          </p>

          <p className="mt-6 text-base leading-[1.7] text-muted">
            {entry.summary}
          </p>

          {entry.highlights.length > 0 && (
            <div className="mt-8 border-t border-line pt-6">
              <h2 className="font-body text-xs font-semibold uppercase tracking-widest text-accent">
                Highlights
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-[1.6] text-muted">
                {entry.highlights.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="text-accent" aria-hidden="true">
                      &ndash;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {entry.metric && (
            <div className="mt-8 border-t border-line pt-6">
              <span className="font-display text-4xl text-text tabular-nums">
                {entry.metric.value}
                {entry.metric.suffix}
              </span>
              <span className="ml-3 text-xs uppercase tracking-wider text-muted">
                {entry.metric.label}
              </span>
            </div>
          )}
        </div>

        {/* Certifications section */}
        {certifications.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-2xl uppercase tracking-tight text-text md:text-3xl">
              Certifications
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-card border border-accent/20 bg-surface p-4 transition-transform duration-200 hover:-translate-y-1 hover:border-accent/55"
                >
                  <h3 className="font-display text-lg uppercase tracking-tight text-text">
                    {cert.title}
                  </h3>
                  {(cert.issuer || cert.date) && (
                    <p className="mt-1 text-xs text-muted">
                      {[cert.issuer, cert.date].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  {cert.file && (
                    <a
                      href={cert.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-xs font-medium text-accent underline-offset-4 hover:underline"
                    >
                      View certificate &rarr;
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
