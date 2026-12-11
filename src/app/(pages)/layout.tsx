import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { SiteActions } from "@/components/site-actions";
import { SiteFooter } from "@/components/site-footer";
import { ReadingProgress } from "@/components/page-motion";

export default function PagesLayout({ children }: { children: ReactNode }) {
  return (
    <SiteActions>
      <ReadingProgress />
      <Header />
      <main id="main">{children}</main>
      <SiteFooter />
    </SiteActions>
  );
}
