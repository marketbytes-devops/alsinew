import QatarToUkraine from "@/views/LandingPage/QatarToUkraine";
import QatarToUkraineData from "@/views/LandingPage/QatarToUkraineData.js";

export const metadata = {
  title: {
    absolute: QatarToUkraineData.meta.title,
  },
  description: QatarToUkraineData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/qatar-to-ukraine-door-to-door-cargo-services",
  },
  openGraph: {
    title: QatarToUkraineData.meta.title,
    description: QatarToUkraineData.meta.description,
    url: "https://www.alsiglobal.com/qatar-to-ukraine-door-to-door-cargo-services",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToUkraineData.meta.title,
    description: QatarToUkraineData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToUkraine />;
}
