import OmanToUsa from "@/views/LandingPage/OmanToUsa";
import OmanToUsaData from "@/views/LandingPage/OmanToUsaData.js";

export const metadata = {
  title: {
    absolute: OmanToUsaData.meta.title,
  },
  description: OmanToUsaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-oman-to-usa",
  },
  openGraph: {
    title: OmanToUsaData.meta.title,
    description: OmanToUsaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-oman-to-usa",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OmanToUsaData.meta.title,
    description: OmanToUsaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToUsa />;
}
