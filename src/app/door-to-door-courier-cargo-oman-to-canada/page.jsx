import OmanToCanada from "@/views/LandingPage/OmanToCanada";
import OmanToCanadaData from "@/views/LandingPage/OmanToCanadaData.js";

export const metadata = {
  title: {
    absolute: OmanToCanadaData.meta.title,
  },
  description: OmanToCanadaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-oman-to-canada",
  },
  openGraph: {
    title: OmanToCanadaData.meta.title,
    description: OmanToCanadaData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-oman-to-canada",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OmanToCanadaData.meta.title,
    description: OmanToCanadaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToCanada />;
}
