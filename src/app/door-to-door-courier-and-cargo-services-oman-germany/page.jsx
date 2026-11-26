import OmanToGermanyCargo from "@/views/LandingPage/OmanToGermanyCargo";
import OmanToGermanyCargoData from "@/views/LandingPage/OmanToGermanyCargoData.js";

export const metadata = {
  title: {
    absolute: OmanToGermanyCargoData.meta.title,
  },
  description: OmanToGermanyCargoData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-oman-germany",
  },
  openGraph: {
    title: OmanToGermanyCargoData.meta.title,
    description: OmanToGermanyCargoData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-oman-germany",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OmanToGermanyCargoData.meta.title,
    description: OmanToGermanyCargoData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToGermanyCargo />;
}
