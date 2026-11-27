import Austria from "@/views/LandingPage/Austria";
import austriaData from "@/views/LandingPage/austriaData.js";

export const metadata = {
  title: {
    absolute: austriaData.meta.title,
  },
  description: austriaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-dubai-austria",
  },
  openGraph: {
    title: austriaData.meta.title,
    description: austriaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-dubai-austria",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: austriaData.meta.title,
    description: austriaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Austria />;
}
