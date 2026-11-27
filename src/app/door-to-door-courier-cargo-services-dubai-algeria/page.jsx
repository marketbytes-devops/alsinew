import DubaiToAlgeria from "@/views/LandingPage/DubaiToAlgeria";
import DubaiToAlgeriaData from "@/views/LandingPage/DubaiToAlgeriaData.js";

export const metadata = {
  title: {
    absolute: DubaiToAlgeriaData.meta.title,
  },
  description: DubaiToAlgeriaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-dubai-algeria",
  },
  openGraph: {
    title: DubaiToAlgeriaData.meta.title,
    description: DubaiToAlgeriaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-dubai-algeria",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DubaiToAlgeriaData.meta.title,
    description: DubaiToAlgeriaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DubaiToAlgeria />;
}
