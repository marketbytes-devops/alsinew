import OmanToBangladesh from "@/views/LandingPage/OmanToBangladesh";
import OmanToBangladeshData from "@/views/LandingPage/OmanToBangladeshData.js";

export const metadata = {
  title: {
    absolute: OmanToBangladeshData.meta.title,
  },
  description: OmanToBangladeshData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-oman-to-bangladesh",
  },
  openGraph: {
    title: OmanToBangladeshData.meta.title,
    description: OmanToBangladeshData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-oman-to-bangladesh",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OmanToBangladeshData.meta.title,
    description: OmanToBangladeshData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToBangladesh />;
}
