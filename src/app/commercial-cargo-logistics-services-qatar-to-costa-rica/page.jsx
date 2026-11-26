import QatarToCostaRicaCargo from "@/views/LandingPage/QatarToCostaRicaCargo";

export const metadata = {
  title: "ALSI Global LLC - Comprehensive Logistics Solutions",
  description:
    "ALSI Global LLC: Your trusted partner for reliable, efficient, and seamless logistics services including customs clearance, freight forwarding, and warehousing.",
  alternates: {
    canonical: "https://www.alsiglobal.com/commercial-cargo-logistics-services-qatar-to-costa-rica",
  },
  openGraph: {
    title: "ALSI Global LLC - Comprehensive Logistics Solutions",
    description:
      "ALSI Global LLC: Your trusted partner for reliable, efficient, and seamless logistics services including customs clearance, freight forwarding, and warehousing across Oman, UAE, Qatar, and Saudi Arabia.",
    url: "https://www.alsiglobal.com/commercial-cargo-logistics-services-qatar-to-costa-rica",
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
  return <QatarToCostaRicaCargo />;
}
