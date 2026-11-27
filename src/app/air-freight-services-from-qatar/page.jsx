import AirFreightQatar from "@/views/LandingPage/AirFreightQatar";
import AirFreightQatarData from "@/views/LandingPage/AirFreightQatarData.js";

export const metadata = {
  title: {
    absolute: AirFreightQatarData.meta.title,
  },
  description: AirFreightQatarData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/air-freight-services-from-qatar",
  },
  openGraph: {
    title: AirFreightQatarData.meta.title,
    description: AirFreightQatarData.meta.description,
    url: "https://www.alsiglobal.com/air-freight-services-from-qatar",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: AirFreightQatarData.meta.title,
    description: AirFreightQatarData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <AirFreightQatar />;
}
