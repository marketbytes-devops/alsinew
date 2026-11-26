import QatarToBhutan from "@/views/LandingPage/QatarToBhutan";
import QatarToBhutanData from "@/views/LandingPage/QatarToBhutanData.js";

export const metadata = {
  title: {
    absolute: QatarToBhutanData.meta.title,
  },
  description: QatarToBhutanData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-to-bhutan",
  },
  openGraph: {
    title: QatarToBhutanData.meta.title,
    description: QatarToBhutanData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-to-bhutan",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToBhutanData.meta.title,
    description: QatarToBhutanData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToBhutan />;
}
