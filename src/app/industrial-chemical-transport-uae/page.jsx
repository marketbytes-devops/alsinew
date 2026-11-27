import IndustrialChemicalTransportUAE from "@/views/LandingPageV1/IndustrialChemicalTransportUAE";
import industrialChemicalTransportUAEData from "@/views/LandingPageV1/industrialChemicalTransportUAEData.js";

export const metadata = {
  title: {
    absolute: industrialChemicalTransportUAEData.meta.title,
  },
  description: industrialChemicalTransportUAEData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/industrial-chemical-transport-uae",
  },
  openGraph: {
    title: industrialChemicalTransportUAEData.meta.title,
    description: industrialChemicalTransportUAEData.meta.description,
    url: "https://www.alsiglobal.com/industrial-chemical-transport-uae",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: industrialChemicalTransportUAEData.meta.title,
    description: industrialChemicalTransportUAEData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <IndustrialChemicalTransportUAE />;
}
