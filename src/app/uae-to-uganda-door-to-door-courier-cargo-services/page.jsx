import UaeToUganda from "@/views/LandingPage/UaeToUganda";
import UaeToUgandaData from "@/views/LandingPage/UaeToUgandaData.js";

export const metadata = {
  title: {
    absolute: UaeToUgandaData.meta.title,
  },
  description: UaeToUgandaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/uae-to-uganda-door-to-door-courier-cargo-services",
  },
  openGraph: {
    title: UaeToUgandaData.meta.title,
    description: UaeToUgandaData.meta.description,
    url: "https://www.alsiglobal.com/uae-to-uganda-door-to-door-courier-cargo-services",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: UaeToUgandaData.meta.title,
    description: UaeToUgandaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <UaeToUganda />;
}
