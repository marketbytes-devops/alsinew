import QatarToBotswana from "@/views/LandingPage/QatarToBotswana";
import QatarToBotswanaData from "@/views/LandingPage/QatarToBotswanaData.js";

export const metadata = {
  title: {
    absolute: QatarToBotswanaData.meta.title,
  },
  description: QatarToBotswanaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-qatar-to-botswana",
  },
  openGraph: {
    title: QatarToBotswanaData.meta.title,
    description: QatarToBotswanaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-qatar-to-botswana",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToBotswanaData.meta.title,
    description: QatarToBotswanaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToBotswana />;
}
