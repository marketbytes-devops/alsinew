import DubaiToCameroon from "@/views/LandingPage/DubaiToCameroon";
import dubaiToCameroonData from "@/views/LandingPage/dubaiToCameroonData.js";

export const metadata = {
  title: {
    absolute: dubaiToCameroonData.meta.title,
  },
  description: dubaiToCameroonData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-dubai-cameroon",
  },
  openGraph: {
    title: dubaiToCameroonData.meta.title,
    description: dubaiToCameroonData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-dubai-cameroon",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: dubaiToCameroonData.meta.title,
    description: dubaiToCameroonData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToCameroon />;
}
