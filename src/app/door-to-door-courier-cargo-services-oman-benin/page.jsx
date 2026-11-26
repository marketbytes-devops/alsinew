import OmanToBenin from "@/views/LandingPage/OmanToBenin";
import OmanToBeninData from "@/views/LandingPage/OmanToBeninData.js";

export const metadata = {
  title: {
    absolute: OmanToBeninData.meta.title,
  },
  description: OmanToBeninData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-benin",
  },
  openGraph: {
    title: OmanToBeninData.meta.title,
    description: OmanToBeninData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-benin",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OmanToBeninData.meta.title,
    description: OmanToBeninData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToBenin />;
}
