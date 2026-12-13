import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Poster from "@/components/artwork/Poster";
import BeautyShowcase from "@/components/artwork/BeautyShowcase";
import { getNextProject, getProject, projects } from "@/content/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.intro,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(slug);
  const index = projects.findIndex((item) => item.slug === slug) + 1;

  return (
    <article className="pt-[92px]">
      <header className="shell">
        <div className="mono-label flex items-center justify-between gap-4 border-b border-eastbay/15 pb-4 text-eastbay/55">
          <Link href="/#work" className="inline-flex items-center gap-2 transition-colors hover:text-eastbay">
            <span aria-hidden="true">←</span> All work
          </Link>
          <span>
            Project {String(index).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <p className="mono-label mt-10 text-eastbay/55">
          {project.category} — {project.tags.join(" / ")}
        </p>
        <h1 className="display mt-3 text-[clamp(2.6rem,8.6vw,7.6rem)] leading-[0.84]">
          {project.title}
        </h1>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-b border-eastbay/15 pb-8">
          <p className="deva text-[clamp(1.4rem,2.6vw,2rem)] text-eastbay/85">{project.hindi}</p>
          <div className="flex items-center gap-6">
            <p className="mono-label text-eastbay/55">
              {project.year} — Delhi, India
            </p>
            {project.liveHref ? (
              <Link
                href={project.liveHref}
                className="mono-label inline-flex items-center gap-2 rounded-full border border-eastbay/30 px-4 py-2 transition-colors hover:bg-eastbay hover:text-cream"
              >
                Live prototype
                <svg className="arrow-u h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.5 9.5 9.5 2.5M9.5 2.5H4M9.5 2.5v5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            ) : null}
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <p className="text-[clamp(1.15rem,1.9vw,1.6rem)] leading-[1.45] lg:col-span-7">
            {project.intro}
          </p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-start border-t border-eastbay/15 pt-5 lg:col-span-4 lg:col-start-9">
            {[
              ["Year", project.year],
              ["Duration", project.duration],
              ["Client", project.client],
              ["Scope", project.scope],
            ].map(([label, value]) => (
              <div key={label} className={label === "Scope" ? "col-span-2" : ""}>
                <dt className="mono-label text-eastbay/45">{label}</dt>
                <dd className="mt-1.5 text-[1rem] leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="shell mt-12 sm:mt-16">
        <figure data-reveal suppressHydrationWarning>
          <div className="mx-auto max-w-[820px] border border-eastbay/15 bg-cream p-3 sm:p-5">
            {project.coverImage ? (
              <img
                src={project.coverImage}
                alt={project.title + " — campaign still life"}
                className="aspect-[4/3] w-full object-cover object-[50%_58%]"
              />
            ) : (
              <Poster name={project.artwork} className="aspect-square w-full" />
            )}
          </div>
          <figcaption className="mono-label mx-auto mt-3 flex max-w-[820px] justify-between gap-4 text-eastbay/45">
            <span>Cover — {project.title}</span>
            <span>{project.year}</span>
          </figcaption>
        </figure>
      </div>

      {project.showcase === "beauty" ? <BeautyShowcase /> : null}

      <div className="shell mt-16 sm:mt-24">
        {project.sections.map((section, sectionIndex) => (
          <section
            key={section.heading}
            data-reveal suppressHydrationWarning
            className="grid gap-6 border-t border-eastbay/15 py-10 sm:grid-cols-12 sm:gap-8 sm:py-14"
          >
            <div className="sm:col-span-4">
              <p className="mono-label text-eastbay/45">
                Fig. {String(sectionIndex + (project.showcase === "beauty" ? 9 : 1)).padStart(2, "0")}
              </p>
            </div>
            <div className="sm:col-span-8">
              <h2 className="display-soft text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.12]">
                {section.heading}
              </h2>
              <p className="mt-5 max-w-[54ch] text-[1.02rem] leading-[1.65] text-eastbay/85 sm:text-[1.1rem]">
                {section.body}
              </p>
              {section.artwork ? (
                <div className="mt-8 border border-eastbay/15 bg-cream p-3">
                  <Poster name={section.artwork} className="aspect-[4/3] w-full" />
                </div>
              ) : null}
              {section.caption ? (
                <p className="mono-label mt-3 text-eastbay/45">{section.caption}</p>
              ) : null}
            </div>
          </section>
        ))}
      </div>

      <div className="shell mt-12">
        <blockquote data-reveal suppressHydrationWarning className="mx-auto max-w-[52rem] text-center">
          <p className="display-soft text-[clamp(1.8rem,4.4vw,3.4rem)] leading-[1.08]">
            “{project.subtitle}”
          </p>
          <footer className="mono-label mt-6 text-eastbay/45">
            {project.client} — {project.year}
          </footer>
        </blockquote>
      </div>

      <nav aria-label="Next project" className="shell mt-20 border-t border-eastbay/20 pt-8 sm:mt-28">
        <Link href={`/work/${next.slug}`} className="group block">
          <div className="mono-label flex items-center justify-between text-eastbay/50">
            <span>Next project</span>
            <span>{next.category}</span>
          </div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <span className="display text-[clamp(3rem,11vw,8rem)] leading-[0.85] transition-colors duration-500 group-hover:text-eastbay-deep">
              {next.title}
            </span>
            <span className="mono-label inline-flex items-center gap-2 pb-2">
              View case study
              <svg className="arrow-u h-3.5 w-3.5" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2.5 9.5 9.5 2.5M9.5 2.5H4M9.5 2.5v5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </Link>
      </nav>
    </article>
  );
}