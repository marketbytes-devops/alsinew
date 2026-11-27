import AutomotiveLogisticsServicesOman from "@/views/LandingPage/AutomotiveLogisticsServicesOman";
import AutomotiveLogisticsServicesOmanData from "@/views/LandingPage/AutomotiveLogisticsServicesOmanData.js";

export const metadata = {
  title: {
    absolute: AutomotiveLogisticsServicesOmanData.meta.title,
  },
  description: AutomotiveLogisticsServicesOmanData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/automotive-logistics-services-oman",
  },
  openGraph: {
    title: AutomotiveLogisticsServicesOmanData.meta.title,
    description: AutomotiveLogisticsServicesOmanData.meta.description,
    url: "https://www.alsiglobal.com/automotive-logistics-services-oman",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: AutomotiveLogisticsServicesOmanData.meta.title,
    description: AutomotiveLogisticsServicesOmanData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <AutomotiveLogisticsServicesOman />;
}
