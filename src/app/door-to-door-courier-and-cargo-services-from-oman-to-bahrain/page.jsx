import Bahrain from "@/views/LandingPage/Bahrain";
import bahrainData from "@/views/LandingPage/bahrainData.js";

export const metadata = {
  title: {
    absolute: bahrainData.meta.title,
  },
  description: bahrainData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-oman-to-bahrain",
  },
  openGraph: {
    title: bahrainData.meta.title,
    description: bahrainData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-oman-to-bahrain",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: bahrainData.meta.title,
    description: bahrainData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Bahrain />;
}
