import { useDispatch } from "react-redux";
import { NavLink } from "react-router";
import { pageGroups } from "@/config/sections";
import { loggedOut } from "@/store/authSlice";

const linkClass = ({ isActive }) =>
  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors " +
  (isActive
    ? "bg-brand font-medium text-white"
    : "text-white/75 hover:bg-white/10 hover:text-white");

export default function Sidebar({ isOpen, onClose }) {
  const dispatch = useDispatch();

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={
          "fixed inset-y-0 left-0 z-50 flex w-72 shrink-0 flex-col bg-sidebar transition-[translate,visibility] duration-300 lg:visible lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 " +
          (isOpen ? "visible translate-x-0" : "invisible -translate-x-full")
        }
      >
        <p className="flex h-16 shrink-0 items-center gap-2 border-b border-white/10 px-6 text-xl font-semibold text-white">
          innsaei
          <span className="text-xs font-normal tracking-widest text-white/60 uppercase">
            Dashboard
          </span>
        </p>

        <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-5">
          <NavLink to="/dashboard" end onClick={onClose} className={linkClass}>
            Overview
          </NavLink>

          {pageGroups.map(({ title, sections }) => (
            <div key={title} className="flex flex-col gap-1">
              <p className="px-3 pb-2 text-xs font-bold tracking-widest text-white/60 uppercase">
                {title}
              </p>

              {sections.map((section, index) => (
                <NavLink
                  key={section.slug}
                  to={"/dashboard/" + section.slug}
                  onClick={onClose}
                  className={linkClass}
                >
                  <span className="w-4 text-xs opacity-60">{index + 1}</span>
                  {section.title}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => dispatch(loggedOut())}
          className="border-t border-white/10 px-6 py-4 text-left text-sm text-white/75 hover:text-white"
        >
          Log out
        </button>
      </aside>
    </>
  );
}
