import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { mailto, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "Ymir Labs sets no cookies, runs no analytics and loads no third-party trackers.",
  path: "/legal/privacy",
  og: "privacy",
});

// TODO(founder): have this reviewed when Nutin Technologies incorporates, and confirm the
// hosting provider named below (the site is built to deploy on Vercel).

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" lede="The short version: this site doesn’t track you.">
      <h2>What this site collects</h2>
      <p>
        Nothing, deliberately. This site sets no cookies, runs no analytics, and loads no third-party trackers, scripts or fonts.
        There are no forms. It is a set of static pages.
      </p>
      <h2>Hosting</h2>
      <p>
        The site is served by a hosting provider (currently Vercel), which processes standard technical data such as IP
        addresses in order to deliver the pages and protect the service from abuse. We don&rsquo;t use that data to identify or
        profile visitors.
      </p>
      <h2>If you email us</h2>
      <p>
        If you write to <a href={mailto()}>{site.email}</a>, we receive what you choose to send, and use it only to reply and to
        continue the conversation you started. We don&rsquo;t sell it, and we don&rsquo;t add you to a mailing list.
      </p>
      <h2>Other sites</h2>
      <p>
        Some links lead elsewhere: the REN training log, GitHub and X. Those sites have their own privacy practices.
      </p>
      <h2>Questions</h2>
      <p>
        Ask us anything about this policy at <a href={mailto("Privacy")}>{site.email}</a>. See also the{" "}
        <Link href="/legal/terms">terms</Link>.
      </p>
    </LegalPage>
  );
}
