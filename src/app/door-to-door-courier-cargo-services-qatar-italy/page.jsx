import Italy from "@/views/LandingPage/Italy";
import italyData from "@/views/LandingPage/italyData.js";

export const metadata = {
  title: {
    absolute: italyData.meta.title,
  },
  description: italyData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-italy",
  },
  openGraph: {
    title: italyData.meta.title,
    description: italyData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-qatar-italy",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: italyData.meta.title,
    description: italyData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Italy />;
}
