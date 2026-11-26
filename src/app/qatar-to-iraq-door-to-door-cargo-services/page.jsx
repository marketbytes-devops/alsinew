import QatarToIraq from "@/views/LandingPage/QatarToIraq";
import QatarToIraqData from "@/views/LandingPage/QatarToIraqData.js";

export const metadata = {
  title: {
    absolute: QatarToIraqData.meta.title,
  },
  description: QatarToIraqData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/qatar-to-iraq-door-to-door-cargo-services",
  },
  openGraph: {
    title: QatarToIraqData.meta.title,
    description: QatarToIraqData.meta.description,
    url: "https://www.alsiglobal.com/qatar-to-iraq-door-to-door-cargo-services",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToIraqData.meta.title,
    description: QatarToIraqData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToIraq />;
}
