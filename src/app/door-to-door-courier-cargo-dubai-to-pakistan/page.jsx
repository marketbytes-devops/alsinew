import DubaiToPakistan from "@/views/LandingPage/DubaiToPakistan";
import DubaiToPakistanData from "@/views/LandingPage/dubaiToPakistanData.js";

export const metadata = {
  title: {
    absolute: DubaiToPakistanData.meta.title,
  },
  description: DubaiToPakistanData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-dubai-to-pakistan",
  },
  openGraph: {
    title: DubaiToPakistanData.meta.title,
    description: DubaiToPakistanData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-dubai-to-pakistan",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DubaiToPakistanData.meta.title,
    description: DubaiToPakistanData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToPakistan />;
}
