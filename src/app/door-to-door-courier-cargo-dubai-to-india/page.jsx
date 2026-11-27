import DubaiToIndia from "@/views/LandingPage/DubaiToIndia";
import DubaiToIndiaData from "@/views/LandingPage/DubaiToIndiaData.js";

export const metadata = {
  title: {
    absolute: DubaiToIndiaData.meta.title,
  },
  description: DubaiToIndiaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-dubai-to-india",
  },
  openGraph: {
    title: DubaiToIndiaData.meta.title,
    description: DubaiToIndiaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-dubai-to-india",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DubaiToIndiaData.meta.title,
    description: DubaiToIndiaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToIndia />;
}
