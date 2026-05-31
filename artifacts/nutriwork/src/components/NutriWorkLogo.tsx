import { SVGProps } from "react";

export function NutriWorkLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center gap-2 font-bold text-2xl tracking-tight text-foreground" data-testid="logo-nutriwork">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <path
          d="M16 29C23.1797 29 29 23.1797 29 16C29 8.8203 23.1797 3 16 3C8.8203 3 3 8.8203 3 16C3 23.1797 8.8203 29 16 29Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 21C18.7614 21 21 18.7614 21 16C21 13.2386 18.7614 11 16 11C13.2386 11 11 13.2386 11 16C11 18.7614 13.2386 21 16 21Z"
          fill="#22C55E"
        />
        <path
          d="M11 16C11 18.7614 13.2386 21 16 21"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      NutriWork
    </div>
  );
}
