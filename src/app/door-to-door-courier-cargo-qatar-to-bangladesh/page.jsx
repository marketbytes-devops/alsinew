import QatarToBangladesh from "@/views/LandingPage/QatarToBangladesh";
import QatarToBangladeshData from "@/views/LandingPage/QatarToBangladeshData.js";

export const metadata = {
  title: {
    absolute: QatarToBangladeshData.meta.title,
  },
  description: QatarToBangladeshData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-qatar-to-bangladesh",
  },
  openGraph: {
    title: QatarToBangladeshData.meta.title,
    description: QatarToBangladeshData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-qatar-to-bangladesh",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToBangladeshData.meta.title,
    description: QatarToBangladeshData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToBangladesh />;
}
