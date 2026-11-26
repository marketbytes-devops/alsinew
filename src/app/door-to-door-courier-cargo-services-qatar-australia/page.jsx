import Australia from "@/views/LandingPage/Australia";
import australiaData from "@/views/LandingPage/australiaData.js";

export const metadata = {
  title: {
    absolute: australiaData.meta.title,
  },
  description: australiaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-australia",
  },
  openGraph: {
    title: australiaData.meta.title,
    description: australiaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-australia",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: australiaData.meta.title,
    description: australiaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Australia />;
}
