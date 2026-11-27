import Indonesia from "@/views/LandingPage/Indonesia";
import indonesiaData from "@/views/LandingPage/indonesiaData.js";

export const metadata = {
  title: {
    absolute: indonesiaData.meta.title,
  },
  description: indonesiaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-saudi-indonesia",
  },
  openGraph: {
    title: indonesiaData.meta.title,
    description: indonesiaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-saudi-indonesia",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: indonesiaData.meta.title,
    description: indonesiaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Indonesia />;
}
