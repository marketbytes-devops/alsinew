import QatarToBarbados from "@/views/LandingPage/QatarToBarbados";
import QatarToBarbadosData from "@/views/LandingPage/qatarToBarbadosData.js";

export const metadata = {
  title: {
    absolute: QatarToBarbadosData.meta.title,
  },
  description: QatarToBarbadosData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-barbados",
  },
  openGraph: {
    title: QatarToBarbadosData.meta.title,
    description: QatarToBarbadosData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-barbados",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToBarbadosData.meta.title,
    description: QatarToBarbadosData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToBarbados />;
}
