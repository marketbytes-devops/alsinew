import OmanToArmenia from "@/views/LandingPage/OmanToArmenia";
import OmanToArmeniaData from "@/views/LandingPage/OmanToArmeniaData.js";

export const metadata = {
  title: {
    absolute: OmanToArmeniaData.meta.title,
  },
  description: OmanToArmeniaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-oman-to-armenia",
  },
  openGraph: {
    title: OmanToArmeniaData.meta.title,
    description: OmanToArmeniaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-oman-to-armenia",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OmanToArmeniaData.meta.title,
    description: OmanToArmeniaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToArmenia />;
}
