import Morocco from "@/views/LandingPage/Morocco";
import moroccoData from "@/views/LandingPage/moroccoData.js";

export const metadata = {
  title: {
    absolute: moroccoData.meta.title,
  },
  description: moroccoData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-morocco",
  },
  openGraph: {
    title: moroccoData.meta.title,
    description: moroccoData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-morocco",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: moroccoData.meta.title,
    description: moroccoData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Morocco />;
}
