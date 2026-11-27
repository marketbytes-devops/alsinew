import DubaiToEthiopiaCargo from "@/views/LandingPage/DubaiToEthiopiaCargo";
import DubaiToEthiopiaCargoData from "@/views/LandingPage/DubaiToEthiopiaCargoData.js";

export const metadata = {
  title: {
    absolute: DubaiToEthiopiaCargoData.meta.title,
  },
  description: DubaiToEthiopiaCargoData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-dubai-to-ethiopia",
  },
  openGraph: {
    title: DubaiToEthiopiaCargoData.meta.title,
    description: DubaiToEthiopiaCargoData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-dubai-to-ethiopia",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DubaiToEthiopiaCargoData.meta.title,
    description: DubaiToEthiopiaCargoData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToEthiopiaCargo />;
}
