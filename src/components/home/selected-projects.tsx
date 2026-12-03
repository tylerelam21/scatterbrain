import Link from "next/link";
import { InlineEditable } from "./inline-editable";
import { updateProjectField } from "@/server/actions/work";

interface FeaturedProject {
  id: string;
  slug: string;
  title: string;
  tagline: string | null;
  heroImageId: string | null;
}

// A couple of real projects already have a hand-drawn editorial cover
// (see public/work/*.svg, from the Dec 2026 design brief) instead of a
// photo — a diagram, not a screenshot. Anything else falls back to its
// uploaded hero photo, or an empty placeholder box.
const ILLUSTRATED_COVERS: Record<string, string> = {
  playbook: "/work/playbook-cover.svg",
  "terminus-painting": "/work/terminus-cover.svg",
};

// Homepage "01 / From the workshop" — a simple tile grid of real featured
// work, not the old alternating-spread layout (that treatment now lives
// on each project's own case-study page). Real project data only; no
// placeholder tiles when there's nothing featured yet.
export function SelectedProjects({
  projects,
  editable,
}: {
  projects: FeaturedProject[];
  editable: boolean;
}) {
  if (projects.length === 0 && !editable) return null;

  return (
    <section className="mt-16 border-t border-border pt-8">
      <h2 className="text-xs tracking-[0.15em] text-muted uppercase">01 / From the workshop</h2>

      {projects.length === 0 ? (
        <p className="mt-6 text-sm text-muted">Nothing marked Featured yet.</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
          {projects.map((project) => {
            const illustratedCover = ILLUSTRATED_COVERS[project.slug];
            return (
            <div key={project.id}>
              <Link href={`/work/${project.slug}`} className="block">
                {illustratedCover ? (
                  // eslint-disable-next-line @next/next/no-img-element -- static editorial illustration, not a photo next/image needs to optimize
                  <img
                    src={illustratedCover}
                    alt={project.title}
                    className="aspect-[16/9] w-full rounded-lg object-cover"
                  />
                ) : project.heroImageId ? (
                  // eslint-disable-next-line @next/next/no-img-element -- authorized, dynamically-owned photo served through /api/photos/[id]
                  <img
                    src={`/api/photos/${project.heroImageId}`}
                    alt={project.title}
                    className="aspect-[16/9] w-full rounded-lg object-cover"
                  />
                ) : (
                  // Visitors never see a blank cover box — a project without
                  // a real image just runs text-only, per the design
                  // brief's "never display blank placeholders."
                  editable && (
                    <div className="flex aspect-[16/9] w-full items-center justify-center rounded-lg border border-dashed border-border text-xs text-muted">
                      No cover image yet
                    </div>
                  )
                )}
              </Link>
              <p className="mt-3 text-ink">
                <Link href={`/work/${project.slug}`} className="hover:text-accent">
                  {project.title}
                </Link>
              </p>
              {(project.tagline || editable) && (
                <p className="mt-0.5 text-sm text-muted">
                  <InlineEditable
                    value={project.tagline ?? ""}
                    editable={editable}
                    onSave={updateProjectField.bind(null, project.id, project.slug, "tagline")}
                    placeholder="A short tagline"
                    className="block"
                  />
                </p>
              )}
            </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
