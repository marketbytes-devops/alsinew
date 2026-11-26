import OmanToIndia from "@/views/LandingPage/OmanToIndia";
import OmanToIndiaData from "@/views/LandingPage/OmanToIndiaData.js";

export const metadata = {
  title: {
    absolute: OmanToIndiaData.meta.title,
  },
  description: OmanToIndiaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-oman-to-india",
  },
  openGraph: {
    title: OmanToIndiaData.meta.title,
    description: OmanToIndiaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-oman-to-india",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OmanToIndiaData.meta.title,
    description: OmanToIndiaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToIndia />;
}
