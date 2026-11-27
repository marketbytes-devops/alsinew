import HazardousTransportUAE from "@/views/LandingPageV1/HazardousTransportUAE";
import hazardousTransportUAEData from "@/views/LandingPageV1/HazardousTransportUAEData.js";

export const metadata = {
  title: {
    absolute: hazardousTransportUAEData.meta.title,
  },
  description: hazardousTransportUAEData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/hazardous-goods-transport-uae",
  },
  openGraph: {
    title: hazardousTransportUAEData.meta.title,
    description: hazardousTransportUAEData.meta.description,
    url: "https://www.alsiglobal.com/hazardous-goods-transport-uae",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: hazardousTransportUAEData.meta.title,
    description: hazardousTransportUAEData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <HazardousTransportUAE />;
}
