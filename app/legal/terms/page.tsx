import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { mailto, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms",
  description: "Terms for using the Ymir Labs website. © 2026 Nutin Technologies.",
  path: "/legal/terms",
  og: "terms",
});

// TODO(founder): have these terms reviewed before or at incorporation of Nutin Technologies.

export default function TermsPage() {
  return (
    <LegalPage title="Terms" lede="Plain terms for a plain website.">
      <h2>Who runs this site</h2>
      <p>
        This site is published by Ymir Labs, the AI research lab of Nutin Technologies. Nutin Technologies is not yet
        incorporated and will incorporate on funding.
      </p>
      <h2>What the content is</h2>
      <p>
        The content is provided for information. Results are reported as measured, with their method. Plans, roadmaps and
        product descriptions are statements of intent, not commitments; they are labelled as such and depend on funding.
      </p>
      <p>
        Nothing on this site is an offer of employment, of investment, or of any product or service.
      </p>
      <h2>Names and logos</h2>
      <p>
        © 2026 Nutin Technologies. The Ymir Labs, Candid and Nutin names and logos belong to Nutin Technologies. You are welcome
        to quote and link to this site with attribution.
      </p>
      <h2>Links to other sites</h2>
      <p>We link to sites we don&rsquo;t control, such as GitHub and X, and aren&rsquo;t responsible for their content.</p>
      <h2>Changes and contact</h2>
      <p>
        We may update these terms; the date above will change when we do. Questions go to{" "}
        <a href={mailto("Terms")}>{site.email}</a>. See also the <Link href="/legal/privacy">privacy policy</Link>.
      </p>
    </LegalPage>
  );
}
