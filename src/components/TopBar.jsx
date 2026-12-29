import { Link } from "react-router";

const today = new Date().toLocaleDateString("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

export default function TopBar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 grid h-16 grid-cols-[1fr_auto_1fr] items-center border-b border-line bg-white px-4 md:px-8">
      <button
        type="button"
        aria-label="Open menu"
        onClick={onMenuClick}
        className="w-fit text-2xl leading-none lg:invisible"
      >
        ☰
      </button>

      <Link to="/dashboard">
        <img src="/innsaei-green.svg" alt="Innsaei" className="h-8 w-auto" />
      </Link>

      <p className="hidden justify-self-end text-sm text-muted sm:block">
        {today}
      </p>
    </header>
  );
}