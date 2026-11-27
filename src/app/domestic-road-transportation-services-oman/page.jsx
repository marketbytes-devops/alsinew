import DomesticRoadTransportationOman from "@/views/LandingPage/DomesticRoadTransportationOman";
import DomesticRoadTransportationOmanData from "@/views/LandingPage/DomesticRoadTransportationOmanData.js";

export const metadata = {
  title: {
    absolute: DomesticRoadTransportationOmanData.meta.title,
  },
  description: DomesticRoadTransportationOmanData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/domestic-road-transportation-services-oman",
  },
  openGraph: {
    title: DomesticRoadTransportationOmanData.meta.title,
    description: DomesticRoadTransportationOmanData.meta.description,
    url: "https://www.alsiglobal.com/domestic-road-transportation-services-oman",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DomesticRoadTransportationOmanData.meta.title,
    description: DomesticRoadTransportationOmanData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DomesticRoadTransportationOman />;
}
