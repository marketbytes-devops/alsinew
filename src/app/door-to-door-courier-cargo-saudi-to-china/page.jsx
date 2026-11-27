import SaudiToChina from "@/views/LandingPage/SaudiToChina";
import SaudiToChinaData from "@/views/LandingPage/SaudiToChinaData.js";

export const metadata = {
  title: {
    absolute: SaudiToChinaData.meta.title,
  },
  description: SaudiToChinaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-saudi-to-china",
  },
  openGraph: {
    title: SaudiToChinaData.meta.title,
    description: SaudiToChinaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-saudi-to-china",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: SaudiToChinaData.meta.title,
    description: SaudiToChinaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <SaudiToChina />;
}
