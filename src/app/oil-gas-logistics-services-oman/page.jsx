import OilGasLogisticsServicesOman from "@/views/LandingPage/OilGasLogisticsServicesOman";
import OilGasLogisticsServicesOmanData from "@/views/LandingPage/OilGasLogisticsServicesOmanData.js";

export const metadata = {
  title: {
    absolute: OilGasLogisticsServicesOmanData.meta.title,
  },
  description: OilGasLogisticsServicesOmanData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/oil-gas-logistics-services-oman",
  },
  openGraph: {
    title: OilGasLogisticsServicesOmanData.meta.title,
    description: OilGasLogisticsServicesOmanData.meta.description,
    url: "https://www.alsiglobal.com/oil-gas-logistics-services-oman",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OilGasLogisticsServicesOmanData.meta.title,
    description: OilGasLogisticsServicesOmanData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OilGasLogisticsServicesOman />;
}
