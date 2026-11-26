import OmanToGermanyCargo from "@/views/LandingPage/OmanToGermanyCargo";

export const metadata = {
  title: "ALSI Global LLC - Comprehensive Logistics Solutions",
  description:
    "ALSI Global LLC: Your trusted partner for reliable, efficient, and seamless logistics services including customs clearance, freight forwarding, and warehousing.",
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-oman-germany",
  },
  openGraph: {
    title: "ALSI Global LLC - Comprehensive Logistics Solutions",
    description:
      "ALSI Global LLC: Your trusted partner for reliable, efficient, and seamless logistics services including customs clearance, freight forwarding, and warehousing across Oman, UAE, Qatar, and Saudi Arabia.",
    url: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-oman-germany",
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
  return <OmanToGermanyCargo />;
}
