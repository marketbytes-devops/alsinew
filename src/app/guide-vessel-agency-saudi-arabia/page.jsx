import GuideVesselAgencySaudiArabia from "@/views/LandingPage/GuideVesselAgencySaudiArabia";
import GuideVesselAgencySaudiArabiaData from "@/views/LandingPage/GuideVesselAgencySaudiArabiaData.js";

export const metadata = {
  title: {
    absolute: GuideVesselAgencySaudiArabiaData.meta.title,
  },
  description: GuideVesselAgencySaudiArabiaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/guide-vessel-agency-saudi-arabia",
  },
  openGraph: {
    title: GuideVesselAgencySaudiArabiaData.meta.title,
    description: GuideVesselAgencySaudiArabiaData.meta.description,
    url: "https://www.alsiglobal.com/guide-vessel-agency-saudi-arabia",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: GuideVesselAgencySaudiArabiaData.meta.title,
    description: GuideVesselAgencySaudiArabiaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <GuideVesselAgencySaudiArabia />;
}
