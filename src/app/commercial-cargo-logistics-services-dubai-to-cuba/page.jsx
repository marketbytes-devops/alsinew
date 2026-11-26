import DubaiToCubaCargo from "@/views/LandingPage/DubaiToCubaCargo";
import DubaiToCubaCargoData from "@/views/LandingPage/DubaiToCubaCargoData.js";

export const metadata = {
  title: {
    absolute: DubaiToCubaCargoData.meta.title,
  },
  description: DubaiToCubaCargoData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/commercial-cargo-logistics-services-dubai-to-cuba",
  },
  openGraph: {
    title: DubaiToCubaCargoData.meta.title,
    description: DubaiToCubaCargoData.meta.description,
    url: "https://www.alsiglobal.com/commercial-cargo-logistics-services-dubai-to-cuba",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DubaiToCubaCargoData.meta.title,
    description: DubaiToCubaCargoData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToCubaCargo />;
}
