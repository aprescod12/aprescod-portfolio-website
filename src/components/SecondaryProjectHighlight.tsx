import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function SecondaryProjectHighlight({ project }: { project: Project }) {
  const image = project.cardImage;

  return (
    <article className="grid items-center gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:p-8">
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wider text-blue-300">
          Research highlight · Machine learning
        </p>
        <h2 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {project.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">{project.description}</p>
        {project.context ? (
          <p className="mt-3 text-xs leading-relaxed text-zinc-400">
            {project.context}{project.year ? ` · ${project.year}` : ""}
            {project.collaborated ? ` · With ${project.collaborated}` : ""}
          </p>
        ) : null}
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
              {tag}
            </li>
          ))}
        </ul>
        <Link href={`/projects/${project.slug}`} className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-blue-300 transition-colors hover:border-blue-300/40 hover:bg-blue-400/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">
          View case study <span aria-hidden="true">↗</span>
        </Link>
      </div>
      {image ? (
        <figure className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2">
          <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
            sizes="(max-width: 768px) 100vw, 520px" className="h-auto w-full rounded-xl" />
          <figcaption className="px-2 pt-2 pb-1 text-xs leading-relaxed text-zinc-400">{image.caption}</figcaption>
        </figure>
      ) : null}
    </article>
  );
}
