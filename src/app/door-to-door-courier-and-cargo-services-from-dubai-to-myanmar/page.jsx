import Myanmar from "@/views/LandingPage/Myanmar";
import myanmarData from "@/views/LandingPage/myanmarData.js";

export const metadata = {
  title: {
    absolute: myanmarData.meta.title,
  },
  description: myanmarData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-dubai-to-myanmar",
  },
  openGraph: {
    title: myanmarData.meta.title,
    description: myanmarData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-dubai-to-myanmar",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: myanmarData.meta.title,
    description: myanmarData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Myanmar />;
}
