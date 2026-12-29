import { Link } from "react-router";
import { pageGroups } from "@/config/sections";

export default function OverviewPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-semibold">Overview</h1>
        <p className="mt-2 text-sm text-muted">
          Manage the text and images of the Innsaei website from one place.
        </p>
      </div>

      {pageGroups.map(({ title, sections }) => (
        <section key={title} className="flex flex-col gap-4">
          <h2 className="font-semibold">
            {title}
            <span className="ml-2 text-sm font-normal text-muted">
              {sections.length} sections
            </span>
          </h2>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {sections.map(({ slug, title: name, description }) => (
              <Link
                key={slug}
                to={"/dashboard/" + slug}
                className="group rounded-xl border border-line bg-white p-5 transition hover:border-brand/40 hover:shadow-sm"
              >
                <h3 className="font-semibold group-hover:text-brand">{name}</h3>
                <p className="mt-2 text-sm text-muted">{description}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
