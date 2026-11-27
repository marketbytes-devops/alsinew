import HazardousGoodsTransportOman from "@/views/LandingPageV1/HazardousGoodsTransportOman";
import hazardousGoodsTransportOmanData from "@/views/LandingPageV1/hazardousGoodsTransportOmanData.js";

export const metadata = {
  title: {
    absolute: hazardousGoodsTransportOmanData.meta.title,
  },
  description: hazardousGoodsTransportOmanData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/hazardous-goods-transport-oman",
  },
  openGraph: {
    title: hazardousGoodsTransportOmanData.meta.title,
    description: hazardousGoodsTransportOmanData.meta.description,
    url: "https://www.alsiglobal.com/hazardous-goods-transport-oman",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: hazardousGoodsTransportOmanData.meta.title,
    description: hazardousGoodsTransportOmanData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <HazardousGoodsTransportOman />;
}
