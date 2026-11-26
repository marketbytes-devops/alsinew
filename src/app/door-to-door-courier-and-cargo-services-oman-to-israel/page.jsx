import Israel from "@/views/LandingPage/Israel";
import israelData from "@/views/LandingPage/israelData.js";

export const metadata = {
  title: {
    absolute: israelData.meta.title,
  },
  description: israelData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-oman-to-israel",
  },
  openGraph: {
    title: israelData.meta.title,
    description: israelData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-and-cargo-services-oman-to-israel",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: israelData.meta.title,
    description: israelData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Israel />;
}
