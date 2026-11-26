import QatarToUsa from "@/views/LandingPage/QatarToUsa";
import QatarToUsaData from "@/views/LandingPage/QatarToUsaData.js";

export const metadata = {
  title: {
    absolute: QatarToUsaData.meta.title,
  },
  description: QatarToUsaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-qatar-to-usa",
  },
  openGraph: {
    title: QatarToUsaData.meta.title,
    description: QatarToUsaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-qatar-to-usa",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: QatarToUsaData.meta.title,
    description: QatarToUsaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToUsa />;
}
