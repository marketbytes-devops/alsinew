import ShipSpareLogisticsQatar from "@/views/LandingPage/ShipSpareLogisticsQatar";
import ShipSpareLogisticsQatarData from "@/views/LandingPage/ShipSpareLogisticsQatarData.js";

export const metadata = {
  title: {
    absolute: ShipSpareLogisticsQatarData.meta.title,
  },
  description: ShipSpareLogisticsQatarData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/ship-spare-logistics-service-qatar",
  },
  openGraph: {
    title: ShipSpareLogisticsQatarData.meta.title,
    description: ShipSpareLogisticsQatarData.meta.description,
    url: "https://www.alsiglobal.com/ship-spare-logistics-service-qatar",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: ShipSpareLogisticsQatarData.meta.title,
    description: ShipSpareLogisticsQatarData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <ShipSpareLogisticsQatar />;
}
