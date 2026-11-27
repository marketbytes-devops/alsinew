import Turkey from "@/views/LandingPage/Turkey";
import turkeyData from "@/views/LandingPage/turkeyData.js";

export const metadata = {
  title: {
    absolute: turkeyData.meta.title,
  },
  description: turkeyData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/courier-and-cargo-services-saudi-to-turkey",
  },
  openGraph: {
    title: turkeyData.meta.title,
    description: turkeyData.meta.description,
    url: "https://www.alsiglobal.com/courier-and-cargo-services-saudi-to-turkey",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: turkeyData.meta.title,
    description: turkeyData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Turkey />;
}
