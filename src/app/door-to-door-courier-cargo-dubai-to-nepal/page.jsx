import DubaiToNepal from "@/views/LandingPage/DubaiToNepal";
import dubaiToNepalData from "@/views/LandingPage/dubaiToNepalData.js";

export const metadata = {
  title: {
    absolute: dubaiToNepalData.meta.title,
  },
  description: dubaiToNepalData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-dubai-to-nepal",
  },
  openGraph: {
    title: dubaiToNepalData.meta.title,
    description: dubaiToNepalData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-dubai-to-nepal",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: dubaiToNepalData.meta.title,
    description: dubaiToNepalData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToNepal />;
}
