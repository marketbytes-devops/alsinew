import France from "@/views/LandingPage/France";
import franceData from "@/views/LandingPage/franceData.js";

export const metadata = {
  title: {
    absolute: franceData.meta.title,
  },
  description: franceData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-saudi-france",
  },
  openGraph: {
    title: franceData.meta.title,
    description: franceData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-saudi-france",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: franceData.meta.title,
    description: franceData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <France />;
}
