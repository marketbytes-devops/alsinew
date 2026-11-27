import AirFreightSaudi from "@/views/LandingPage/AirFreightSaudi";
import AirFreightSaudiData from "@/views/LandingPage/AirFreightSaudiData.js";

export const metadata = {
  title: {
    absolute: AirFreightSaudiData.meta.title,
  },
  description: AirFreightSaudiData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/air-freight-services-from-saudi-arabia",
  },
  openGraph: {
    title: AirFreightSaudiData.meta.title,
    description: AirFreightSaudiData.meta.description,
    url: "https://www.alsiglobal.com/air-freight-services-from-saudi-arabia",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: AirFreightSaudiData.meta.title,
    description: AirFreightSaudiData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <AirFreightSaudi />;
}
