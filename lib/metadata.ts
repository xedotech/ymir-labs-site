import type { Metadata } from "next";
import { site } from "@/content/site";
import { ogPages, ogSize, type OgSlug } from "./og-pages";


interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  og: OgSlug;
  /** Use the bare title without the " · Ymir Labs" suffix (home page). */
  absoluteTitle?: boolean;
}

export function pageMetadata({ title, description, path, og, absoluteTitle }: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${site.name}`;
  const image = { url: `/og/${og}.png`, ...ogSize, alt: `${ogPages[og].title}: ${ogPages[og].subtitle}` };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path, types: { "application/atom+xml": [{ url: "/log/feed.xml", title: `${site.name} log` }] } },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en",
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: site.x.handle,
      creator: site.x.handle,
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
