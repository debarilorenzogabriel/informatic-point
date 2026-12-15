export const LogoMark = ({ className = "h-9 w-9" }) => (
  <svg
    viewBox="0 0 48 48"
    className={className}
    role="img"
    aria-label="Logo Informatic Point"
  >
    <rect x="4" y="4" width="40" height="40" rx="11" fill="#071426" />
    <circle cx="17" cy="24" r="4.5" fill="#00B8D9" />
    <path
      d="M27 17.5l9.5 6.5-9.5 6.5"
      fill="none"
      stroke="#6D5DF6"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Logo = ({ light = false }) => (
  <span className="flex min-w-0 items-center gap-2.5">
    <LogoMark />
    <span
      className={`font-display text-base font-bold sm:text-lg tracking-tight ${
        light ? "text-paper" : "text-ink"
      }`}
    >
      Informatic<span className="text-brand">Point</span>
    </span>
  </span>
);

export default Logo;
