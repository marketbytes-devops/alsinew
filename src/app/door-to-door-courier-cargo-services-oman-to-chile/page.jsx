import Chile from "@/views/LandingPage/Chile";
import chileData from "@/views/LandingPage/chileData.js";

export const metadata = {
  title: {
    absolute: chileData.meta.title,
  },
  description: chileData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-to-chile",
  },
  openGraph: {
    title: chileData.meta.title,
    description: chileData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-to-chile",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: chileData.meta.title,
    description: chileData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Chile />;
}
