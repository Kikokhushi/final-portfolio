import Link from "next/link";
import Poster from "./artwork/Poster";
import type { Project } from "@/content/projects";

export default function StampCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor
      className="stamp stamp-lg group relative block p-4 pb-6 text-eastbay transition-transform duration-500 ease-out hover:-translate-y-1.5 hover:rotate-[-0.7deg] focus-visible:-translate-y-1.5 sm:p-5 sm:pb-7"
    >
      <div className="flex items-center justify-between pb-3">
        <span className="mono-label text-eastbay/60">{String(index + 1).padStart(2, "0")}</span>
        <span className="mono-label text-eastbay/60">{project.category}</span>
      </div>

      <div className="relative overflow-hidden">
        <Poster
          name={project.artwork}
          className="aspect-square w-full transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-eastbay/0 transition-colors duration-500 group-hover:bg-eastbay/10">
          <span className="mono-label translate-y-2 rounded-full bg-eastbay px-4 py-2 text-rum opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View project
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3 border-t border-eastbay/15 pt-3">
        <div>
          <h3 className="display text-[clamp(1.6rem,3.4vw,2.35rem)] leading-none">{project.title}</h3>
          <p className="mt-2 text-[1rem] leading-snug text-eastbay/75">{project.subtitle}</p>
        </div>
        <span className="display shrink-0 pt-1 text-[clamp(1.3rem,2.2vw,1.8rem)] leading-none">{project.duration}</span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="mono-label text-eastbay/60">[{project.tags[0]}]</p>
        <p className="deva text-[1rem] text-eastbay/80">{project.hindi}</p>
      </div>
    </Link>
  );
}