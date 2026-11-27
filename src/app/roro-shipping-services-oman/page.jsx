import RoRoShippingServicesOman from "@/views/LandingPage/RoRoShippingServicesOman";
import RoRoShippingServicesOmanData from "@/views/LandingPage/RoRoShippingServicesOmanData.js";

export const metadata = {
  title: {
    absolute: RoRoShippingServicesOmanData.meta.title,
  },
  description: RoRoShippingServicesOmanData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/roro-shipping-services-oman",
  },
  openGraph: {
    title: RoRoShippingServicesOmanData.meta.title,
    description: RoRoShippingServicesOmanData.meta.description,
    url: "https://www.alsiglobal.com/roro-shipping-services-oman",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: RoRoShippingServicesOmanData.meta.title,
    description: RoRoShippingServicesOmanData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <RoRoShippingServicesOman />;
}
