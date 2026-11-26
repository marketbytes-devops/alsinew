import QatarToCyprus from "@/views/LandingPage/QatarToCyprus";
import qatarToCyprusData from "@/views/LandingPage/qatarToCyprusData.js";

export const metadata = {
  title: {
    absolute: qatarToCyprusData.meta.title,
  },
  description: qatarToCyprusData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-cyprus",
  },
  openGraph: {
    title: qatarToCyprusData.meta.title,
    description: qatarToCyprusData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-cyprus",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: qatarToCyprusData.meta.title,
    description: qatarToCyprusData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToCyprus />;
}
