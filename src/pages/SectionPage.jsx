import { Navigate, useParams } from "react-router";
import { findSection } from "@/config/sections";

export default function SectionPage() {
  const { slug } = useParams();
  const section = findSection(slug);

  if (!section) return <Navigate to="/dashboard" replace />;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs text-muted">{section.group}</p>
        <h1 className="mt-2 text-2xl font-semibold">{section.title}</h1>
        <p className="mt-2 text-sm text-muted">{section.description}</p>
      </div>

      <p className="rounded-xl border border-line bg-white p-5 text-sm text-muted">
        This form will be added after its API is tested.
      </p>
    </div>
  );
}