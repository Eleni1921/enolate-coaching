import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Outer rounded square */}
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="8"
          className="fill-primary"
        />
        {/* Stylized "E" letter — three horizontal bars with a creative twist */}
        <path
          d="M9 8.5h14M9 16h11M9 23.5h14"
          className="stroke-primary-foreground"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Vertical bar of E */}
        <path
          d="M9 8.5v15"
          className="stroke-primary-foreground"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Small accent dot — represents growth/spark */}
        <circle cx="24.5" cy="11" r="2" className="fill-primary-foreground opacity-60" />
      </svg>
      <span className="text-xl font-bold tracking-tight text-foreground">
        Enolate<span className="text-primary"> Coaching</span>
      </span>
    </Link>
  );
}

export function LogoIcon({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        className="fill-primary"
      />
      <path
        d="M9 8.5h14M9 16h11M9 23.5h14"
        className="stroke-primary-foreground"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M9 8.5v15"
        className="stroke-primary-foreground"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="24.5" cy="11" r="2" className="fill-primary-foreground opacity-60" />
    </svg>
  );
}
