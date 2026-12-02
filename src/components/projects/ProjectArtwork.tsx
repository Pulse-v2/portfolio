import { Layers, PawPrint, Rotate3d, ShoppingBag, Store, Truck, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ArtworkIcon, ArtworkPattern, Project } from "@/types/project";

const icons: Record<ArtworkIcon, LucideIcon> = {
  truck: Truck,
  layers: Layers,
  "rotate-3d": Rotate3d,
  store: Store,
  "shopping-bag": ShoppingBag,
  "paw-print": PawPrint,
};

const patterns: Record<ArtworkPattern, string> = {
  dots: "bg-[radial-gradient(var(--border-strong)_1px,transparent_1.5px)] bg-[size:20px_20px]",
  grid: "bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-[size:32px_32px]",
  lines: "bg-[repeating-linear-gradient(135deg,transparent_0_15px,var(--border)_15px_16px)]",
};

/** Up to three real capabilities of the product, shown as chips. */
function getHighlights(project: Project): string[] {
  const features = project.features.filter((f) => !f.planned).map((f) => f.label);
  const source = features.length > 0 ? features : (project.examples ?? []).map((e) => e.title);
  return source.slice(0, 3);
}

interface ProjectArtworkProps {
  project: Project;
  className?: string;
}

/**
 * Designed cover for projects whose screenshots cannot be shown (for example,
 * confidential client work). It is an illustration built from the project's
 * own data, not an imitation of a screenshot.
 */
export function ProjectArtwork({ project, className }: ProjectArtworkProps) {
  const Icon = icons[project.artwork?.icon ?? "layers"];
  const pattern = patterns[project.artwork?.pattern ?? "dots"];
  const highlights = getHighlights(project);

  return (
    <div
      role="img"
      aria-label={`${project.title} — illustration`}
      className={cn("@container relative isolate h-full w-full overflow-hidden bg-surface-raised", className)}
    >
      {/* Pattern fading towards the bottom right. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_left,black_10%,transparent_75%)]",
          pattern,
        )}
      />
      {/* Accent glow. */}
      <div
        aria-hidden="true"
        className="absolute -top-1/3 -right-1/4 -z-10 aspect-square w-3/4 rounded-full bg-accent opacity-15 blur-3xl"
      />
      {/* Oversized icon as a watermark. */}
      <Icon
        aria-hidden="true"
        strokeWidth={0.75}
        className="absolute -right-[6%] -bottom-[14%] -z-10 size-[62%] text-accent opacity-20 transition-transform duration-500 ease-out group-hover:-rotate-3"
      />

      <div className="flex h-full flex-col justify-between gap-4 p-5 @md:p-8">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-surface text-accent shadow-sm @md:size-12">
            <Icon aria-hidden="true" className="size-5 @md:size-6" />
          </span>
          <span className="font-mono text-[0.6875rem] tracking-widest text-subtle uppercase">
            {project.organization ?? project.category}
          </span>
        </div>

        {highlights.length > 0 && (
          <ul className="flex max-w-[85%] flex-col items-start gap-2">
            {highlights.map((label) => (
              <li
                key={label}
                className="max-w-full truncate rounded-md border border-border bg-surface/90 px-3 py-1.5 text-xs text-muted shadow-sm backdrop-blur-sm @md:text-sm"
              >
                {label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
