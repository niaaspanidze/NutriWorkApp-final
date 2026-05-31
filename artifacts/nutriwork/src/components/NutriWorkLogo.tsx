export function NutriWorkLogo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className ?? ""}`} data-testid="logo-nutriwork">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Avocado outer skin — dark green pear/teardrop shape */}
        <path
          d="M18 2C18 2 10 8 10 19C10 24.523 13.477 29 18 29C22.523 29 26 24.523 26 19C26 8 18 2 18 2Z"
          fill="#15803D"
        />
        {/* Avocado flesh — lighter green inner */}
        <path
          d="M18 6C18 6 12.5 11 12.5 19C12.5 23.142 14.91 26.5 18 26.5C21.09 26.5 23.5 23.142 23.5 19C23.5 11 18 6 18 6Z"
          fill="#86EFAC"
        />
        {/* Avocado pit — warm brown circle */}
        <ellipse cx="18" cy="20.5" rx="4.5" ry="5" fill="#92400E" />
        {/* Pit highlight */}
        <ellipse cx="16.5" cy="18.5" rx="1.2" ry="1.5" fill="#B45309" opacity="0.6" />
      </svg>
      <span
        style={{ fontWeight: 800, fontSize: "1.25rem", letterSpacing: "-0.02em", color: "#1F2937" }}
      >
        Nutri<span style={{ color: "#22C55E" }}>Work</span>
      </span>
    </div>
  );
}
