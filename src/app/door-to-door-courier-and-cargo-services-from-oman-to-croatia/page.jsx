import OmanToCroatia from "@/views/LandingPage/OmanToCroatia";
import OmanToCroatiaData from "@/views/LandingPage/OmanToCroatiaData.js";

export const metadata = {
  title: {
    absolute: OmanToCroatiaData.meta.title,
  },
  description: OmanToCroatiaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-oman-to-croatia",
  },
  openGraph: {
    title: OmanToCroatiaData.meta.title,
    description: OmanToCroatiaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-oman-to-croatia",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OmanToCroatiaData.meta.title,
    description: OmanToCroatiaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToCroatia />;
}
