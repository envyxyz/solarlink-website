import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

/** The normal page chrome: the floating nav, the page and the footer. A page that is an app (the solar calculator) leaves it out. */
export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      {children}
      <Footer />
    </>
  );
}
