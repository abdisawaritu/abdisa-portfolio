import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "404: This page could not be found.",
};

/**
 * The page for an address that does not exist (docs/DESIGN.md, section 9). It
 * replaces the Next.js default, which follows the visitor's system color
 * scheme and has no `<main>` for the skip link to reach. The title and the
 * wording are the default's own. The navbar and footer come from the root
 * layout, so they already lead back into the site.
 */
export default function NotFound() {
  return (
    <main id="main">
      <Container className="section-spacing">
        <h1 className="text-h1">404</h1>
        <p className="mt-2 text-muted">This page could not be found.</p>
      </Container>
    </main>
  );
}
