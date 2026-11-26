import QatarToCroatiaCargo from "@/views/LandingPage/QatarToCroatiaCargo";
import QatarToCroatiaCargoData from "@/views/LandingPage/QatarToCroatiaCargoData.js";

export const metadata = {
  title: {
    absolute: QatarToCroatiaCargoData.meta.title,
  },
  description: QatarToCroatiaCargoData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/commercial-cargo-logistics-services-qatar-to-croatia",
  },
  openGraph: {
    title: QatarToCroatiaCargoData.meta.title,
    description: QatarToCroatiaCargoData.meta.description,
    url: "https://www.alsiglobal.com/commercial-cargo-logistics-services-qatar-to-croatia",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToCroatiaCargoData.meta.title,
    description: QatarToCroatiaCargoData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToCroatiaCargo />;
}
