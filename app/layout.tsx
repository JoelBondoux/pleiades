import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const imageUrl = new URL("/og.png", `${protocol}://${host}`).toString();

  return {
    title: "Pleiades — Seven quiet signals, one night sky",
    description:
      "A tactile observing companion and AtlasMind demonstration project.",
    openGraph: {
      title: "Pleiades — Seven quiet signals",
      description:
        "A tactile observing companion for the moments worth looking up.",
      type: "website",
      images: [{ url: imageUrl, width: 1536, height: 1024, alt: "Pleiades — Seven quiet signals. One night sky." }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Pleiades — Seven quiet signals",
      description:
        "A tactile observing companion for the moments worth looking up.",
      images: [imageUrl],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
