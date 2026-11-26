import QatarToBurundi from "@/views/LandingPage/QatarToBurundi";
import QatarToBurundiData from "@/views/LandingPage/QatarToBurundiData.js";

export const metadata = {
  title: {
    absolute: QatarToBurundiData.meta.title,
  },
  description: QatarToBurundiData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-qatar-to-burundi",
  },
  openGraph: {
    title: QatarToBurundiData.meta.title,
    description: QatarToBurundiData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-from-qatar-to-burundi",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToBurundiData.meta.title,
    description: QatarToBurundiData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToBurundi />;
}
