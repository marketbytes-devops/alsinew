import CommercialCargoQatarToCaboVerde from "@/views/LandingPage/CommercialCargoQatarToCaboVerde";
import CommercialCargoQatarToCaboVerdeData from "@/views/LandingPage/CommercialCargoQatarToCaboVerdeData.js";

export const metadata = {
  title: {
    absolute: CommercialCargoQatarToCaboVerdeData.meta.title,
  },
  description: CommercialCargoQatarToCaboVerdeData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/commercial-cargo-qatar-to-cabo-verde",
  },
  openGraph: {
    title: CommercialCargoQatarToCaboVerdeData.meta.title,
    description: CommercialCargoQatarToCaboVerdeData.meta.description,
    url: "https://www.alsiglobal.com/commercial-cargo-qatar-to-cabo-verde",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: CommercialCargoQatarToCaboVerdeData.meta.title,
    description: CommercialCargoQatarToCaboVerdeData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <CommercialCargoQatarToCaboVerde />;
}
