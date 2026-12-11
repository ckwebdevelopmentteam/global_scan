import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & { service: string };

export function ServiceMedicalIcon({ service, ...props }: Props) {
  const artwork = {
    mri: <><rect x="4" y="3" width="23" height="23" rx="7" /><circle cx="15.5" cy="13" r="6" /><path d="M11 14h8l7 12H13l-4-6M13 29h15M16 26v3M24 26v3" /><path d="M8 7h2" /></>,
    ct: <><path d="M7 25a12 12 0 1 1 18 0M5 28h22" /><circle cx="16" cy="13" r="7" /><path d="M12 16h9l7 8H13l-5-5M16 24v4M25 24v4" /></>,
    ultrasound: <><rect x="3" y="4" width="22" height="17" rx="2.5" /><path d="M14 8 8 16a10 10 0 0 0 12 0ZM10 25h8M14 21v4M6 28h16M26 15c5 0 5 11 1 11h-2" /><path d="m24 23-1 4 3 2 2-4" /></>,
    mammography: <><path d="M7 29h20M12 29V6a3 3 0 0 1 3-3h7v5h-6v21M16 13h9v4h-9M16 22h11M22 17v5" /><path d="M8 8v13M6 11h4M6 18h4" /></>,
    echo: <><rect x="3" y="4" width="26" height="20" rx="3" /><path d="M11 29h10M16 24v5M16 19s-7-4-7-8a3.5 3.5 0 0 1 7-1 3.5 3.5 0 0 1 7 1c0 4-7 8-7 8Z" /><path d="M6 15h6l2-3 3 5 2-2h7" /></>,
    xray: <><rect x="6" y="3" width="20" height="26" rx="3" /><path d="M16 7v18M13 9c-5 0-5 4 0 4M19 9c5 0 5 4 0 4M13 15c-6 0-6 4 0 4M19 15c6 0 6 4 0 4M13 21c-4 0-4 3 0 3M19 21c4 0 4 3 0 3" /></>,
  };

  return <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>{artwork[service as keyof typeof artwork]}</svg>;
}
