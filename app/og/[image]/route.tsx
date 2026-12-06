import { renderOg } from "@/lib/og";
import { ogPages, type OgSlug } from "@/lib/og-pages";

// Every page's social card is rendered here at build time as /og/<slug>.png.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(ogPages).map((slug) => ({ image: `${slug}.png` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ image: string }> }) {
  const { image } = await params;
  const slug = image.replace(/\.png$/, "") as OgSlug;
  return renderOg(ogPages[slug]);
}
