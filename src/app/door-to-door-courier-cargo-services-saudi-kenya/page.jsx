import Kenya from "@/views/LandingPage/Kenya";
import kenyaData from "@/views/LandingPage/kenyaData.js";

export const metadata = {
  title: {
    absolute: kenyaData.meta.title,
  },
  description: kenyaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-saudi-kenya",
  },
  openGraph: {
    title: kenyaData.meta.title,
    description: kenyaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-saudi-kenya",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: kenyaData.meta.title,
    description: kenyaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Kenya />;
}
