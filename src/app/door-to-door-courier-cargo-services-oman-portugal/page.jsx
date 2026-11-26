import Portugal from "@/views/LandingPage/Portugal";
import portugalData from "@/views/LandingPage/portugalData.js";

export const metadata = {
  title: {
    absolute: portugalData.meta.title,
  },
  description: portugalData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-portugal",
  },
  openGraph: {
    title: portugalData.meta.title,
    description: portugalData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-portugal",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: portugalData.meta.title,
    description: portugalData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Portugal />;
}
