import OmanToPakistan from "@/views/LandingPage/OmanToPakistan";
import omanToPakistanData from "@/views/LandingPage/omanToPakistanData.js";

export const metadata = {
  title: {
    absolute: omanToPakistanData.meta.title,
  },
  description: omanToPakistanData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-oman-to-pakistan",
  },
  openGraph: {
    title: omanToPakistanData.meta.title,
    description: omanToPakistanData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-oman-to-pakistan",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: omanToPakistanData.meta.title,
    description: omanToPakistanData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToPakistan />;
}
