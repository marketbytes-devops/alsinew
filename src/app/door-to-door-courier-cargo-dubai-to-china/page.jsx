import DubaiToChina from "@/views/LandingPage/DubaiToChina";
import dubaiToChinaData from "@/views/LandingPage/dubaiToChinaData.js";

export const metadata = {
  title: {
    absolute: dubaiToChinaData.meta.title,
  },
  description: dubaiToChinaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-dubai-to-china",
  },
  openGraph: {
    title: dubaiToChinaData.meta.title,
    description: dubaiToChinaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-dubai-to-china",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: dubaiToChinaData.meta.title,
    description: dubaiToChinaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToChina />;
}
