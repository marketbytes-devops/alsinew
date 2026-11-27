import DubaiToCroatiaCargo from "@/views/LandingPage/DubaiToCroatiaCargo";
import DubaiToCroatiaCargoData from "@/views/LandingPage/DubaiToCroatiaCargoData.js";

export const metadata = {
  title: {
    absolute: DubaiToCroatiaCargoData.meta.title,
  },
  description: DubaiToCroatiaCargoData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/commercial-cargo-logistics-services-dubai-to-croatia",
  },
  openGraph: {
    title: DubaiToCroatiaCargoData.meta.title,
    description: DubaiToCroatiaCargoData.meta.description,
    url: "https://www.alsiglobal.com/commercial-cargo-logistics-services-dubai-to-croatia",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DubaiToCroatiaCargoData.meta.title,
    description: DubaiToCroatiaCargoData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToCroatiaCargo />;
}
