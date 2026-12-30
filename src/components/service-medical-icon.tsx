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
    vascular: <><path d="M16 4v24" /><path d="M16 11c-5 0-8 3-8 8v5" /><path d="M16 15c5 0 8 3 8 8v3" /><circle cx="16" cy="7" r="2.5" /><path d="M6 13l4-2M26 17l-4-2" /></>,
    "womens-health": <><path d="M16 27s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12Z" /><path d="M16 12v8M12 16h8" /></>,
    "non-vascular": <><path d="M10 26h12M16 26v-5" /><path d="M13 7h6l-1 10h-4L13 7Z" /><path d="M10 17h12" /><circle cx="16" cy="12" r="1.5" /><path d="m22 6 4 4" /></>,
    "thermal-ablations": <><path d="M16 4c3.5 4.2 6 7.5 6 11.5a6 6 0 1 1-12 0c0-2.5 1-4.8 2.5-7 0 2 1.2 3.2 2.5 3.2 0-2.8.5-5.2 1-7.7Z" /><circle cx="16" cy="17" r="2" /><path d="M11 26h10" /></>,
    "mens-health": <><circle cx="14" cy="18" r="7" /><path d="M19 13l7-7M21 6h5v5" /><path d="M10 18h3l1.5-3 2 6 1.5-3h2" /></>,
    hepatobiliary: <><path d="M6 17c0-6 4.5-10 11-10 5 0 9 2.5 9 6.5 0 3.5-3 5.5-7.5 6.5-3.5.8-6 2.5-8.5 5-2.5 1.5-4-1.5-4-8Z" /><path d="M15 7v12M15 14l4 3" /></>,
  };

  return <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>{artwork[service as keyof typeof artwork]}</svg>;
}
