import SaudiToIndia from "@/views/LandingPage/SaudiToIndia";
import SaudiToIndiaData from "@/views/LandingPage/SaudiToIndiaData.js";

export const metadata = {
  title: {
    absolute: SaudiToIndiaData.meta.title,
  },
  description: SaudiToIndiaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-saudi-india",
  },
  openGraph: {
    title: SaudiToIndiaData.meta.title,
    description: SaudiToIndiaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-saudi-india",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: SaudiToIndiaData.meta.title,
    description: SaudiToIndiaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <SaudiToIndia />;
}
