import OmanToCentralAfricanRepublicCargo from "@/views/LandingPage/OmanToCentralAfricanRepublicCargo";
import OmanToCentralAfricanRepublicCargoData from "@/views/LandingPage/OmanToCentralAfricanRepublicCargoData.js";

export const metadata = {
  title: {
    absolute: OmanToCentralAfricanRepublicCargoData.meta.title,
  },
  description: OmanToCentralAfricanRepublicCargoData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/commercial-cargo-oman-central-african-republic",
  },
  openGraph: {
    title: OmanToCentralAfricanRepublicCargoData.meta.title,
    description: OmanToCentralAfricanRepublicCargoData.meta.description,
    url: "https://www.alsiglobal.com/commercial-cargo-oman-central-african-republic",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OmanToCentralAfricanRepublicCargoData.meta.title,
    description: OmanToCentralAfricanRepublicCargoData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToCentralAfricanRepublicCargo />;
}
