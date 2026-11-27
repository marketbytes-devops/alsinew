import OmanToUkraine from "@/views/LandingPage/OmanToUkraine";
import OmanToUkraineData from "@/views/LandingPage/OmanToUkraineData.js";

export const metadata = {
  title: {
    absolute: OmanToUkraineData.meta.title,
  },
  description: OmanToUkraineData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-cargo-oman-to-ukraine-alsi",
  },
  openGraph: {
    title: OmanToUkraineData.meta.title,
    description: OmanToUkraineData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-cargo-oman-to-ukraine-alsi",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OmanToUkraineData.meta.title,
    description: OmanToUkraineData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToUkraine />;
}
