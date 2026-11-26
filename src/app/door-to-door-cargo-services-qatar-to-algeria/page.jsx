import QatarToAlgeria from "@/views/LandingPage/QatarToAlgeria";
import QatarToAlgeriaData from "@/views/LandingPage/qatarToAlgeriaData.js";

export const metadata = {
  title: {
    absolute: QatarToAlgeriaData.meta.title,
  },
  description: QatarToAlgeriaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-cargo-services-qatar-to-algeria",
  },
  openGraph: {
    title: QatarToAlgeriaData.meta.title,
    description: QatarToAlgeriaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-cargo-services-qatar-to-algeria",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToAlgeriaData.meta.title,
    description: QatarToAlgeriaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToAlgeria />;
}
