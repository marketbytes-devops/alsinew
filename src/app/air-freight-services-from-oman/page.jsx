import AirFreightOman from "@/views/LandingPage/AirFreightOman";
import AirFreightOmanData from "@/views/LandingPage/AirFreightOmanData.js";

export const metadata = {
  title: {
    absolute: AirFreightOmanData.meta.title,
  },
  description: AirFreightOmanData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/air-freight-services-from-oman",
  },
  openGraph: {
    title: AirFreightOmanData.meta.title,
    description: AirFreightOmanData.meta.description,
    url: "https://www.alsiglobal.com/air-freight-services-from-oman",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: AirFreightOmanData.meta.title,
    description: AirFreightOmanData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <AirFreightOman />;
}
