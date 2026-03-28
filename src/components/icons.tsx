import type { SVGProps } from "react";

export function TractorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 4h15" />
      <path d="M12 4v10" />
      <path d="m12 14-3.5 6" />
      <path d="m15.5 20-3.5-6" />
      <path d="M18 4H3" />
      <path d="M5 4v3a2 2 0 0 0 2 2h2" />
      <path d="M16 10h4v4h-4z" />
    </svg>
  );
}
