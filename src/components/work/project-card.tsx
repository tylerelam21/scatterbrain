import Link from "next/link";
import { PROJECT_STATUS_LABELS, projectCategoryLabel, type ProjectStatus } from "@/lib/work/constants";

interface ProjectCardProps {
  slug: string;
  title: string;
  tagline: string | null;
  status: string;
  category: string | null;
  featured: boolean;
  visibility: string;
  isOwner: boolean;
  isLab?: boolean;
}

export function ProjectCard({
  slug,
  title,
  tagline,
  status,
  category,
  featured,
  visibility,
  isOwner,
  isLab,
}: ProjectCardProps) {
  const categoryLabel = projectCategoryLabel(!!isLab, category);

  return (
    <Link href={`/work/${slug}`} className="block py-5">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-lg text-ink">
          {title}
          {featured && <span className="ml-2 text-accent">★</span>}
        </span>
        <span className="shrink-0 text-xs text-muted">
          {PROJECT_STATUS_LABELS[status as ProjectStatus] ?? status}
          {categoryLabel && ` · ${categoryLabel}`}
          {isOwner && visibility !== "PUBLIC" && ` · ${visibility}`}
        </span>
      </div>
      {tagline && <p className="mt-1 text-sm text-muted">{tagline}</p>}
    </Link>
  );
}
