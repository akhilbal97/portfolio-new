import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import portrait from "../../public/portrait.png";
import { profile } from "@/content/profile";

const nav = [
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-16">
      <h2 className="mb-8 text-sm font-semibold uppercase tracking-widest text-muted">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  const { links } = profile;
  // Only show the resume button once the PDF has actually been added to public/.
  const hasResume = existsSync(
    join(process.cwd(), "public", profile.resumeUrl.replace(/^\//, "")),
  );

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-semibold">
            {profile.name}
          </a>
          <ul className="flex gap-6 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="mx-auto w-full max-w-3xl flex-1 px-6">
        {/* Hero */}
        <section className="flex flex-col-reverse gap-10 py-16 sm:flex-row sm:items-center sm:gap-12 sm:py-24">
          <div className="flex-1">
            <p className="mb-3 text-muted">
              {profile.role} · {profile.location}
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Hi, I&apos;m {profile.name}.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              {profile.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:opacity-90"
              >
                Get in touch
              </a>
              {hasResume && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:bg-surface"
                >
                  Download resume
                </a>
              )}
            </div>
          </div>
          <div className="relative aspect-[2/3] w-48 shrink-0 overflow-hidden rounded-2xl bg-black sm:w-64">
            <Image
              src={portrait}
              alt={`Portrait of ${profile.name}`}
              fill
              preload
              sizes="(min-width: 640px) 256px, 192px"
              className="object-cover object-top"
            />
          </div>
        </section>

        <Section id="about" title="About">
          <div className="space-y-4 text-lg leading-relaxed">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <p className="max-w-xl text-lg">
            Open to new opportunities and conversations. The quickest way to
            reach me is by email.
          </p>
          <a
            href={`mailto:${links.email}`}
            className="mt-6 inline-block text-2xl font-semibold underline decoration-line underline-offset-8 hover:decoration-foreground"
          >
            {links.email}
          </a>
          <ul className="mt-8 flex gap-6 text-muted">
            <li>
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </Section>
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        © {profile.name}
      </footer>
    </>
  );
}
