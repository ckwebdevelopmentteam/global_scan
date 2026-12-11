import type { SVGProps } from "react";

/** A compact scanner illustration with a recessed bore and patient table. */
export function ImagingDetailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={30}
      height={30}
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M7 28V12a9 9 0 0 1 9-9h4a9 9 0 0 1 9 9v16" fill="currentColor" fillOpacity=".05" />
      <path d="M7 28V12a9 9 0 0 1 9-9h4a9 9 0 0 1 9 9v16" />
      <circle cx="18" cy="14" r="7" fill="#e4e9dd" />
      <circle cx="18" cy="14" r="4.5" fill="#fffdf7" strokeOpacity=".6" />
      <path d="M14.5 7.9a7 7 0 0 1 7 0" stroke="#879579" strokeWidth="2" />
      <path d="m15 17-4 11h17l-7-11Z" fill="#f5efdf" />
      <path d="m14 21 10 0M11 28h17M14 28v4m11-4v4M12 32h15" />
      <path d="M10.5 11v3" stroke="#879579" strokeWidth="1.7" />
      <circle cx="25.5" cy="23" r=".8" fill="currentColor" stroke="none" />
    </svg>
  );
}
