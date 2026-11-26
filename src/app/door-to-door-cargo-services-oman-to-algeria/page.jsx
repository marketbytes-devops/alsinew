import OmanToAlgeria from "@/views/LandingPage/OmanToAlgeria";
import OmanToAlgeriaData from "@/views/LandingPage/OmanToAlgeriaData.js";

export const metadata = {
  title: {
    absolute: OmanToAlgeriaData.meta.title,
  },
  description: OmanToAlgeriaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-cargo-services-oman-to-algeria",
  },
  openGraph: {
    title: OmanToAlgeriaData.meta.title,
    description: OmanToAlgeriaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-cargo-services-oman-to-algeria",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OmanToAlgeriaData.meta.title,
    description: OmanToAlgeriaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToAlgeria />;
}
