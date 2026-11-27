import Armenia from "@/views/LandingPage/Armenia";
import armeniaData from "@/views/LandingPage/armeniaData.js";

export const metadata = {
  title: {
    absolute: armeniaData.meta.title,
  },
  description: armeniaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-saudi-armenia",
  },
  openGraph: {
    title: armeniaData.meta.title,
    description: armeniaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-saudi-armenia",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: armeniaData.meta.title,
    description: armeniaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Armenia />;
}
