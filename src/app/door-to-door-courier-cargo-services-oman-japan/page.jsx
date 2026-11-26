import OmanToJapan from "@/views/LandingPage/OmanToJapan";
import omanToJapanData from "@/views/LandingPage/omanToJapanData.js";

export const metadata = {
  title: {
    absolute: omanToJapanData.meta.title,
  },
  description: omanToJapanData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-japan",
  },
  openGraph: {
    title: omanToJapanData.meta.title,
    description: omanToJapanData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-japan",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: omanToJapanData.meta.title,
    description: omanToJapanData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToJapan />;
}
