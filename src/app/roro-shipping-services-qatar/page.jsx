import RoRoShippingServicesQatar from "@/views/LandingPage/RoRoShippingServicesQatar";
import RoRoShippingServicesQatarData from "@/views/LandingPage/RoRoShippingServicesQatarData.js";

export const metadata = {
  title: {
    absolute: RoRoShippingServicesQatarData.meta.title,
  },
  description: RoRoShippingServicesQatarData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/roro-shipping-services-qatar",
  },
  openGraph: {
    title: RoRoShippingServicesQatarData.meta.title,
    description: RoRoShippingServicesQatarData.meta.description,
    url: "https://www.alsiglobal.com/roro-shipping-services-qatar",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: RoRoShippingServicesQatarData.meta.title,
    description: RoRoShippingServicesQatarData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <RoRoShippingServicesQatar />;
}
