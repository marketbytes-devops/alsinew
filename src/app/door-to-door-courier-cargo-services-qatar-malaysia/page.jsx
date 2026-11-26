import Malaysia from "@/views/LandingPage/Malaysia";
import malaysiaData from "@/views/LandingPage/malaysiaData.js";

export const metadata = {
  title: {
    absolute: malaysiaData.meta.title,
  },
  description: malaysiaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-malaysia",
  },
  openGraph: {
    title: malaysiaData.meta.title,
    description: malaysiaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-malaysia",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: malaysiaData.meta.title,
    description: malaysiaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Malaysia />;
}
