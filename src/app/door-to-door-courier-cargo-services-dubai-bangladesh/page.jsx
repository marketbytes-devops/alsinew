import DubaiToBangladesh from "@/views/LandingPage/DubaiToBangladesh";
import DubaiToBangladeshData from "@/views/LandingPage/DubaiToBangladeshData.js";

export const metadata = {
  title: {
    absolute: DubaiToBangladeshData.meta.title,
  },
  description: DubaiToBangladeshData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-dubai-bangladesh",
  },
  openGraph: {
    title: DubaiToBangladeshData.meta.title,
    description: DubaiToBangladeshData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-dubai-bangladesh",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DubaiToBangladeshData.meta.title,
    description: DubaiToBangladeshData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToBangladesh />;
}
