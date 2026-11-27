import DubaiToBelgium from "@/views/LandingPage/DubaiToBelgium";
import DubaiToBelgiumData from "@/views/LandingPage/DubaiToBelgiumData.js";

export const metadata = {
  title: {
    absolute: DubaiToBelgiumData.meta.title,
  },
  description: DubaiToBelgiumData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-dubai-belgium",
  },
  openGraph: {
    title: DubaiToBelgiumData.meta.title,
    description: DubaiToBelgiumData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-dubai-belgium",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DubaiToBelgiumData.meta.title,
    description: DubaiToBelgiumData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToBelgium />;
}
