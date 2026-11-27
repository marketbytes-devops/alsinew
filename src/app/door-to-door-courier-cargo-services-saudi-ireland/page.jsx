import SaudiToIreland from "@/views/LandingPage/SaudiToIreland";
import saudiToIrelandData from "@/views/LandingPage/saudiToIrelandData.js";

export const metadata = {
  title: {
    absolute: saudiToIrelandData.meta.title,
  },
  description: saudiToIrelandData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-saudi-ireland",
  },
  openGraph: {
    title: saudiToIrelandData.meta.title,
    description: saudiToIrelandData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-saudi-ireland",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: saudiToIrelandData.meta.title,
    description: saudiToIrelandData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <SaudiToIreland />;
}
