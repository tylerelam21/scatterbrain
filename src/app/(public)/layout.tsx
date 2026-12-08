import { getOwnerUser } from "@/lib/db/queries/users";
import { getAppSettings } from "@/lib/db/queries/settings";
import { SiteFooter } from "@/components/home/site-footer";

// The footer's links are a nice-to-have — a failed settings lookup should
// drop them, never take the whole page down with it.
async function getFooterLinks() {
  try {
    const owner = await getOwnerUser();
    if (!owner) return { linkedin: "", github: "" };
    const content = await getAppSettings(owner.id, ["home.linkedin", "home.github"]);
    return { linkedin: content["home.linkedin"] ?? "", github: content["home.github"] ?? "" };
  } catch (error) {
    console.error("Footer links unavailable:", error);
    return { linkedin: "", github: "" };
  }
}

// PRD §1, §7 — public routes are reachable by anyone; each page filters
// content by visibility itself (owner sees everything, visitors see PUBLIC
// only) rather than being gated at the layout level.
//
// Every public page ends with the same footer (it used to exist only on
// the homepage, so section pages just stopped). Pages' <main> is flex-1,
// which keeps the footer at the bottom of the viewport on short pages.
export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const { linkedin, github } = await getFooterLinks();

  return (
    <>
      {children}
      <div className="mx-auto w-full max-w-4xl px-6 pb-8">
        <SiteFooter linkedin={linkedin} github={github} />
      </div>
    </>
  );
}
