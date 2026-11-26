import QatarToJordan from "@/views/LandingPage/QatarToJordan";
import QatarToJordanData from "@/views/LandingPage/QatarToJordanData.js";

export const metadata = {
  title: {
    absolute: QatarToJordanData.meta.title,
  },
  description: QatarToJordanData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/courier-and-cargo-services-from-qatar-to-jordan",
  },
  openGraph: {
    title: QatarToJordanData.meta.title,
    description: QatarToJordanData.meta.description,
    url: "https://www.alsiglobal.com/courier-and-cargo-services-from-qatar-to-jordan",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToJordanData.meta.title,
    description: QatarToJordanData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToJordan />;
}
