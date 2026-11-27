import DubaiToUsa from "@/views/LandingPage/DubaiToUsa";
import DubaiToUsaData from "@/views/LandingPage/DubaiToUsaData.js";

export const metadata = {
  title: {
    absolute: DubaiToUsaData.meta.title,
  },
  description: DubaiToUsaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-dubai-to-usa",
  },
  openGraph: {
    title: DubaiToUsaData.meta.title,
    description: DubaiToUsaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-dubai-to-usa",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DubaiToUsaData.meta.title,
    description: DubaiToUsaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToUsa />;
}
