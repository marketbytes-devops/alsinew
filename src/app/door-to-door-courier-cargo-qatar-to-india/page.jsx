import QatarToIndia from "@/views/LandingPage/QatarToIndia";
import qatarToIndiaData from "@/views/LandingPage/qatarToIndiaData.js";

export const metadata = {
  title: {
    absolute: qatarToIndiaData.meta.title,
  },
  description: qatarToIndiaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-qatar-to-india",
  },
  openGraph: {
    title: qatarToIndiaData.meta.title,
    description: qatarToIndiaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-qatar-to-india",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: qatarToIndiaData.meta.title,
    description: qatarToIndiaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToIndia />;
}
