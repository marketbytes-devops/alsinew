import WarehouseDistributionQatar from "@/views/LandingPage/WarehouseDistributionQatar";
import WarehouseDistributionQatarData from "@/views/LandingPage/WarehouseDistributionQatarData.js";

export const metadata = {
  title: {
    absolute: WarehouseDistributionQatarData.meta.title,
  },
  description: WarehouseDistributionQatarData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/warehouse-distribution-service-qatar",
  },
  openGraph: {
    title: WarehouseDistributionQatarData.meta.title,
    description: WarehouseDistributionQatarData.meta.description,
    url: "https://www.alsiglobal.com/warehouse-distribution-service-qatar",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: WarehouseDistributionQatarData.meta.title,
    description: WarehouseDistributionQatarData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <WarehouseDistributionQatar />;
}
