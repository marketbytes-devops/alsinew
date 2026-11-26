import QatarToIreland from "@/views/LandingPage/QatarToIreland";
import QatarToIrelandData from "@/views/LandingPage/QatarToIrelandData.js";

export const metadata = {
  title: {
    absolute: QatarToIrelandData.meta.title,
  },
  description: QatarToIrelandData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/qatar-to-ireland-door-to-door-cargo-services",
  },
  openGraph: {
    title: QatarToIrelandData.meta.title,
    description: QatarToIrelandData.meta.description,
    url: "https://www.alsiglobal.com/qatar-to-ireland-door-to-door-cargo-services",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToIrelandData.meta.title,
    description: QatarToIrelandData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToIreland />;
}
