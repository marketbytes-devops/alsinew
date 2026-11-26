import QatarToVietnam from "@/views/LandingPage/QatarToVietnam";
import QatarToVietnamData from "@/views/LandingPage/QatarToVietnamData.js";

export const metadata = {
  title: {
    absolute: QatarToVietnamData.meta.title,
  },
  description: QatarToVietnamData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/qatar-to-vietnam-door-to-door-cargo-services",
  },
  openGraph: {
    title: QatarToVietnamData.meta.title,
    description: QatarToVietnamData.meta.description,
    url: "https://www.alsiglobal.com/qatar-to-vietnam-door-to-door-cargo-services",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToVietnamData.meta.title,
    description: QatarToVietnamData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToVietnam />;
}
