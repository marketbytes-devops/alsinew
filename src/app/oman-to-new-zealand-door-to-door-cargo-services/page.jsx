import OmanToNewZealand from "@/views/LandingPage/OmanToNewZealand";
import OmanToNewZealandData from "@/views/LandingPage/OmanToNewZealandData.js";

export const metadata = {
  title: {
    absolute: OmanToNewZealandData.meta.title,
  },
  description: OmanToNewZealandData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/oman-to-new-zealand-door-to-door-cargo-services",
  },
  openGraph: {
    title: OmanToNewZealandData.meta.title,
    description: OmanToNewZealandData.meta.description,
    url: "https://www.alsiglobal.com/oman-to-new-zealand-door-to-door-cargo-services",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: OmanToNewZealandData.meta.title,
    description: OmanToNewZealandData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <OmanToNewZealand />;
}
