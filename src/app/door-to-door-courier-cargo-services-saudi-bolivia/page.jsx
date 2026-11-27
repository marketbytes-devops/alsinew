import SaudiToBolivia from "@/views/LandingPage/SaudiToBolivia";
import saudiToBoliviaData from "@/views/LandingPage/saudiToBoliviaData.js";

export const metadata = {
  title: {
    absolute: saudiToBoliviaData.meta.title,
  },
  description: saudiToBoliviaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-saudi-bolivia",
  },
  openGraph: {
    title: saudiToBoliviaData.meta.title,
    description: saudiToBoliviaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-saudi-bolivia",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: saudiToBoliviaData.meta.title,
    description: saudiToBoliviaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <SaudiToBolivia />;
}
