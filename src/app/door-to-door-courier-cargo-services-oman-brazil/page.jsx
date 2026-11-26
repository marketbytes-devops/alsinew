import Brazil from "@/views/LandingPage/Brazil";
import brazilData from "@/views/LandingPage/brazilData.js";

export const metadata = {
  title: {
    absolute: brazilData.meta.title,
  },
  description: brazilData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-brazil",
  },
  openGraph: {
    title: brazilData.meta.title,
    description: brazilData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-brazil",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: brazilData.meta.title,
    description: brazilData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Brazil />;
}
