import Albania from "@/views/LandingPage/Albania";
import albaniaData from "@/views/LandingPage/albaniaData.js";

export const metadata = {
  title: {
    absolute: albaniaData.meta.title,
  },
  description: albaniaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-to-albania",
  },
  openGraph: {
    title: albaniaData.meta.title,
    description: albaniaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-to-albania",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: albaniaData.meta.title,
    description: albaniaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Albania />;
}
