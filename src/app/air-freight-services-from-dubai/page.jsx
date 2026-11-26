import AirFreightDubai from "@/views/LandingPage/AirFreightDubai";
import AirFreightDubaiData from "@/views/LandingPage/AirFreightDubaiData.js";

export const metadata = {
  title: {
    absolute: AirFreightDubaiData.meta.title,
  },
  description: AirFreightDubaiData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/air-freight-services-from-dubai",
  },
  openGraph: {
    title: AirFreightDubaiData.meta.title,
    description: AirFreightDubaiData.meta.description,
    url: "https://www.alsiglobal.com/air-freight-services-from-dubai",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: AirFreightDubaiData.meta.title,
    description: AirFreightDubaiData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <AirFreightDubai />;
}
