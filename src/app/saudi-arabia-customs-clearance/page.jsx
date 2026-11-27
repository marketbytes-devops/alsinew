import SaudiArabiaCustomsClearance from "@/views/LandingPage/SaudiArabiaCustomsClearance";
import SaudiArabiaCustomsClearanceData from "@/views/LandingPage/SaudiArabiaCustomsClearanceData.js";

export const metadata = {
  title: {
    absolute: SaudiArabiaCustomsClearanceData.meta.title,
  },
  description: SaudiArabiaCustomsClearanceData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/saudi-arabia-customs-clearance",
  },
  openGraph: {
    title: SaudiArabiaCustomsClearanceData.meta.title,
    description: SaudiArabiaCustomsClearanceData.meta.description,
    url: "https://www.alsiglobal.com/saudi-arabia-customs-clearance",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: SaudiArabiaCustomsClearanceData.meta.title,
    description: SaudiArabiaCustomsClearanceData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <SaudiArabiaCustomsClearance />;
}
