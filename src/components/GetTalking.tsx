import Link from "next/link";

type GetTalkingProps = {
  label?: string;
  href?: string;
  className?: string;
};

export default function GetTalking({
  label = "Get talking",
  href = "/work-with-me",
  className = "",
}: GetTalkingProps) {
  return (
    <Link
      href={href}
      data-cursor
      className={`group inline-flex items-center gap-3 rounded-full bg-eastbay py-2 pl-5 pr-2 text-rum transition-colors duration-300 hover:bg-eastbay-deep ${className}`}
    >
      <span className="mono-label pt-[2px]">{label}</span>
      <span className="grid h-8 w-8 place-items-center rounded-full bg-rum text-eastbay transition-transform duration-500 ease-out group-hover:rotate-45">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2.5 9.5 9.5 2.5M9.5 2.5H4M9.5 2.5v5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  );
}