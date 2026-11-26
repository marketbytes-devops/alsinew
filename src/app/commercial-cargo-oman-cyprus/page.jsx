import OmanToCyprusCargo from "@/views/LandingPage/OmanToCyprusCargo";
import OmanToCyprusCargoData from "@/views/LandingPage/OmanToCyprusCargoData.js";

export const metadata = {
  title: {
    absolute: OmanToCyprusCargoData.meta.title,
  },
  description: OmanToCyprusCargoData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/commercial-cargo-oman-cyprus",
  },
  openGraph: {
    title: OmanToCyprusCargoData.meta.title,
    description: OmanToCyprusCargoData.meta.description,
    url: "https://www.alsiglobal.com/commercial-cargo-oman-cyprus",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OmanToCyprusCargoData.meta.title,
    description: OmanToCyprusCargoData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToCyprusCargo />;
}
