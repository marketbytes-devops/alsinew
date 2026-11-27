import DangerousGoodsCargoQatar from "@/views/LandingPage/DangerousGoodsCargoQatar";
import DangerousGoodsCargoQatarData from "@/views/LandingPage/DangerousGoodsCargoQatarData.js";

export const metadata = {
  title: {
    absolute: DangerousGoodsCargoQatarData.meta.title,
  },
  description: DangerousGoodsCargoQatarData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/dangerous-goods-cargo-service-qatar",
  },
  openGraph: {
    title: DangerousGoodsCargoQatarData.meta.title,
    description: DangerousGoodsCargoQatarData.meta.description,
    url: "https://www.alsiglobal.com/dangerous-goods-cargo-service-qatar",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DangerousGoodsCargoQatarData.meta.title,
    description: DangerousGoodsCargoQatarData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <DangerousGoodsCargoQatar />;
}
