import QatarToJordan from "@/views/LandingPage/QatarToJordan";

export const metadata = {
  title: {
    absolute: "International Cargo & Logistics Services from Qatar to Jordan | ALSI",
  },
  description:
    "ALSI Global delivers reliable cargo shipping and logistics services from Qatar to Jordan, offering sea freight, air freight, freight forwarding, customs clearance, and project cargo solutions.",
  keywords: [
    "cargo shipping Qatar to Jordan",
    "logistics services Qatar to Jordan",
    "air freight Qatar to Jordan",
    "sea freight Qatar to Jordan",
    "freight forwarding Qatar to Jordan",
    "customs clearance Jordan",
    "project cargo logistics",
    "commercial cargo transportation",
    "cargo transportation process",
  ],
  alternates: {
    canonical: "https://www.alsiglobal.com/courier-and-cargo-services-from-qatar-to-jordan",
  },
  openGraph: {
    title: "International Cargo & Logistics Services from Qatar to Jordan | ALSI",
    description:
      "ALSI Global delivers reliable cargo shipping and logistics services from Qatar to Jordan, offering sea freight, air freight, freight forwarding, customs clearance, and project cargo solutions.",
    url: "https://www.alsiglobal.com/courier-and-cargo-services-from-qatar-to-jordan",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "International Cargo & Logistics Services from Qatar to Jordan | ALSI",
    description:
      "ALSI Global delivers reliable cargo shipping and logistics services from Qatar to Jordan, offering sea freight, air freight, freight forwarding, customs clearance, and project cargo solutions.",
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <QatarToJordan />;
}

