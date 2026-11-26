import QatarToJordan from "@/views/LandingPage/QatarToJordan";

export const metadata = {
  title: {
    absolute: "ALSI Global LLC - Comprehensive Logistics Solutions",
  },
  description:
    "ALSI Global LLC: Your trusted partner for reliable, efficient, and seamless logistics services including customs clearance, freight forwarding, and warehousing.",
  keywords: [
    "logistics solutions Oman",
    "customs clearance UAE",
    "freight forwarding Qatar",
    "warehousing Saudi Arabia",
    "project cargo services",
    "ALSI Global LLC",
  ],
  alternates: {
    canonical: "https://www.alsiglobal.com/courier-and-cargo-services-from-qatar-to-jordan",
  },
  openGraph: {
    title: "ALSI Global LLC - Comprehensive Logistics Solutions",
    description:
      "ALSI Global LLC: Your trusted partner for reliable, efficient, and seamless logistics services including customs clearance, freight forwarding, and warehousing across Oman, UAE, Qatar, and Saudi Arabia.",
    url: "https://www.alsiglobal.com/courier-and-cargo-services-from-qatar-to-jordan",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "ALSI Global LLC - Comprehensive Logistics Solutions",
    description:
      "ALSI Global LLC: Your trusted partner for reliable, efficient, and seamless logistics services including customs clearance, freight forwarding, and warehousing.",
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToJordan />;
}


