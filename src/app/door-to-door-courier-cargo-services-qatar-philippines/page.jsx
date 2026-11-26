import Philippines from "@/views/LandingPage/Philippines";
import philippinesData from "@/views/LandingPage/philippinesData.js";

export const metadata = {
  title: {
    absolute: philippinesData.meta.title,
  },
  description: philippinesData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-philippines",
  },
  openGraph: {
    title: philippinesData.meta.title,
    description: philippinesData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-philippines",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: philippinesData.meta.title,
    description: philippinesData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Philippines />;
}
