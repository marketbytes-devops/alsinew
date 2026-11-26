import OmanToBelarus from "@/views/LandingPage/OmanToBelarus";
import omanToBelarusData from "@/views/LandingPage/omanToBelarusData.js";

export const metadata = {
  title: {
    absolute: omanToBelarusData.meta.title,
  },
  description: omanToBelarusData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-belarus",
  },
  openGraph: {
    title: omanToBelarusData.meta.title,
    description: omanToBelarusData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-belarus",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: omanToBelarusData.meta.title,
    description: omanToBelarusData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToBelarus />;
}
