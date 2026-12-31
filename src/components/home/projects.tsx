import { ArrowUpRightIcon } from "lucide-react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import { projects } from "@/data/projects";

const font = Playfair_Display({ subsets: ["latin"] });

const Project = () => {
  return (
    <div className="relative w-full py-6 pt-10">
      <p className="text-sm text-muted-foreground">Things I have built</p>

      <div className="relative">
        <div className="flex flex-wrap gap-2 overflow-hidden">
          {projects.map((p) => (
            <div
              key={p.git || p.url || p.name}
              className="flex w-full flex-col py-4 sm:max-w-[49%]"
            >
              <div className="top flex items-center gap-2">
                <i className={font.className}>{p.name}</i>
              </div>
              <p className="text-sm text-muted-foreground">{p.description}</p>

              <div className="flex items-center gap-2 pt-2 text-muted-foreground">
                {p.git && (
                  <Link
                    title={`${p.name} github repo`}
                    href={p.git}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <span className="text-[9px] uppercase tracking-wide">
                      Github
                    </span>
                  </Link>
                )}
                {p.url && (
                  <Link
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <span className="text-[9px] uppercase tracking-wide">
                      Live
                    </span>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-sm text-muted-foreground transition-colors hover:bg-zinc-50 hover:text-zinc-950 dark:hover:bg-zinc-900/40 dark:hover:text-zinc-50"
          >
            See all projects
            <ArrowUpRightIcon size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Project;
