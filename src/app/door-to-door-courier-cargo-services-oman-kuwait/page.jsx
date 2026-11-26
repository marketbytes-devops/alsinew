import Kuwait from "@/views/LandingPage/Kuwait";
import kuwaitData from "@/views/LandingPage/kuwaitData.js";

export const metadata = {
  title: {
    absolute: kuwaitData.meta.title,
  },
  description: kuwaitData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-kuwait",
  },
  openGraph: {
    title: kuwaitData.meta.title,
    description: kuwaitData.meta.description,
    url: "https://www.alsiglobal.com/door-to-door-courier-cargo-services-oman-kuwait",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: kuwaitData.meta.title,
    description: kuwaitData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <Kuwait />;
}
