import ChemicalTransportUAE from "@/views/LandingPageV1/ChemicalTransportUAE";
import chemicalTransportUAEData from "@/views/LandingPageV1/chemicalTransportUAEData.js";

export const metadata = {
  title: {
    absolute: chemicalTransportUAEData.meta.title,
  },
  description: chemicalTransportUAEData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/chemical-transport-uae",
  },
  openGraph: {
    title: chemicalTransportUAEData.meta.title,
    description: chemicalTransportUAEData.meta.description,
    url: "https://www.alsiglobal.com/chemical-transport-uae",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: chemicalTransportUAEData.meta.title,
    description: chemicalTransportUAEData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <ChemicalTransportUAE />;
}
