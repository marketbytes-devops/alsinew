import TemperatureControlledFreightQatar from "@/views/LandingPage/TemperatureControlledFreightQatar";
import TemperatureControlledFreightQatarData from "@/views/LandingPage/TemperatureControlledFreightQatarData.js";

export const metadata = {
  title: {
    absolute: TemperatureControlledFreightQatarData.meta.title,
  },
  description: TemperatureControlledFreightQatarData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/temperature-controlled-freight-qatar",
  },
  openGraph: {
    title: TemperatureControlledFreightQatarData.meta.title,
    description: TemperatureControlledFreightQatarData.meta.description,
    url: "https://www.alsiglobal.com/temperature-controlled-freight-qatar",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: TemperatureControlledFreightQatarData.meta.title,
    description: TemperatureControlledFreightQatarData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <TemperatureControlledFreightQatar />;
}
