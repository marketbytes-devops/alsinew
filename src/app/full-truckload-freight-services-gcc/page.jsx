import FullTruckloadFreightServicesGCC from "@/views/LandingPage/FullTruckloadFreightServicesGCC";
import FullTruckloadFreightServicesGCCData from "@/views/LandingPage/FullTruckloadFreightServicesGCCData.js";

export const metadata = {
  title: {
    absolute: FullTruckloadFreightServicesGCCData.meta.title,
  },
  description: FullTruckloadFreightServicesGCCData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/full-truckload-freight-services-gcc",
  },
  openGraph: {
    title: FullTruckloadFreightServicesGCCData.meta.title,
    description: FullTruckloadFreightServicesGCCData.meta.description,
    url: "https://www.alsiglobal.com/full-truckload-freight-services-gcc",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: FullTruckloadFreightServicesGCCData.meta.title,
    description: FullTruckloadFreightServicesGCCData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <FullTruckloadFreightServicesGCC />;
}
