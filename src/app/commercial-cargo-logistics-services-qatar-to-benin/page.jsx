import QatarToBeninCargo from "@/views/LandingPage/QatarToBeninCargo";
import QatarToBeninCargoData from "@/views/LandingPage/QatarToBeninCargoData.js";

export const metadata = {
  title: {
    absolute: QatarToBeninCargoData.meta.title,
  },
  description: QatarToBeninCargoData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/commercial-cargo-logistics-services-qatar-to-benin",
  },
  openGraph: {
    title: QatarToBeninCargoData.meta.title,
    description: QatarToBeninCargoData.meta.description,
    url: "https://www.alsiglobal.com/commercial-cargo-logistics-services-qatar-to-benin",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToBeninCargoData.meta.title,
    description: QatarToBeninCargoData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToBeninCargo />;
}
