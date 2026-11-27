import SaudiArabiaToUkraine from "@/views/LandingPage/SaudiArabiaToUkraine";
import SaudiArabiaToUkraineData from "@/views/LandingPage/SaudiArabiaToUkraineData.js";

export const metadata = {
  title: {
    absolute: SaudiArabiaToUkraineData.meta.title,
  },
  description: SaudiArabiaToUkraineData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/saudi-arabia-to-ukraine-door-to-door-cargo-services",
  },
  openGraph: {
    title: SaudiArabiaToUkraineData.meta.title,
    description: SaudiArabiaToUkraineData.meta.description,
    url: "https://www.alsiglobal.com/saudi-arabia-to-ukraine-door-to-door-cargo-services",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: SaudiArabiaToUkraineData.meta.title,
    description: SaudiArabiaToUkraineData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <SaudiArabiaToUkraine />;
}
