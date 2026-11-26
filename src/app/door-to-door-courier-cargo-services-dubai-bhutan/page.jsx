import DubaiToBhutan from "@/views/LandingPage/DubaiToBhutan";
import DubaiToBhutanData from "@/views/LandingPage/dubaiToBhutanData.js";

export const metadata = {
  title: {
    absolute: DubaiToBhutanData.meta.title,
  },
  description: DubaiToBhutanData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-dubai-bhutan",
  },
  openGraph: {
    title: DubaiToBhutanData.meta.title,
    description: DubaiToBhutanData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-dubai-bhutan",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DubaiToBhutanData.meta.title,
    description: DubaiToBhutanData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToBhutan />;
}
