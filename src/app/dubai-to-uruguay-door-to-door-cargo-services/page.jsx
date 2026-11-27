import DubaiToUruguay from "@/views/LandingPage/DubaiToUruguay";
import DubaiToUruguayData from "@/views/LandingPage/DubaiToUruguayData.js";

export const metadata = {
  title: {
    absolute: DubaiToUruguayData.meta.title,
  },
  description: DubaiToUruguayData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/dubai-to-uruguay-door-to-door-cargo-services",
  },
  openGraph: {
    title: DubaiToUruguayData.meta.title,
    description: DubaiToUruguayData.meta.description,
    url: "https://www.alsiglobal.com/dubai-to-uruguay-door-to-door-cargo-services",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DubaiToUruguayData.meta.title,
    description: DubaiToUruguayData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToUruguay />;
}
