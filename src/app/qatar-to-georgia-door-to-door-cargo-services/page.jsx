import QatarToGeorgia from "@/views/LandingPage/QatarToGeorgia";
import QatarToGeorgiaData from "@/views/LandingPage/QatarToGeorgiaData.js";

export const metadata = {
  title: {
    absolute: QatarToGeorgiaData.meta.title,
  },
  description: QatarToGeorgiaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/qatar-to-georgia-door-to-door-cargo-services",
  },
  openGraph: {
    title: QatarToGeorgiaData.meta.title,
    description: QatarToGeorgiaData.meta.description,
    url: "https://www.alsiglobal.com/qatar-to-georgia-door-to-door-cargo-services",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToGeorgiaData.meta.title,
    description: QatarToGeorgiaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToGeorgia />;
}
