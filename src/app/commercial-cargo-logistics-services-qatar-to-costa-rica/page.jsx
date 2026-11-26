import QatarToCostaRicaCargo from "@/views/LandingPage/QatarToCostaRicaCargo";
import QatarToCostaRicaCargoData from "@/views/LandingPage/QatarToCostaRicaCargoData.js";

export const metadata = {
  title: {
    absolute: QatarToCostaRicaCargoData.meta.title,
  },
  description: QatarToCostaRicaCargoData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/commercial-cargo-logistics-services-qatar-to-costa-rica",
  },
  openGraph: {
    title: QatarToCostaRicaCargoData.meta.title,
    description: QatarToCostaRicaCargoData.meta.description,
    url: "https://www.alsiglobal.com/commercial-cargo-logistics-services-qatar-to-costa-rica",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToCostaRicaCargoData.meta.title,
    description: QatarToCostaRicaCargoData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToCostaRicaCargo />;
}
