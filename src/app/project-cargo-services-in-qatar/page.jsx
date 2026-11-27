import ProjectCargoQatar from "@/views/LandingPage/ProjectCargoQatar";
import ProjectCargoQatarData from "@/views/LandingPage/ProjectCargoQatarData.js";

export const metadata = {
  title: {
    absolute: ProjectCargoQatarData.meta.title,
  },
  description: ProjectCargoQatarData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/project-cargo-services-in-qatar",
  },
  openGraph: {
    title: ProjectCargoQatarData.meta.title,
    description: ProjectCargoQatarData.meta.description,
    url: "https://www.alsiglobal.com/project-cargo-services-in-qatar",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: ProjectCargoQatarData.meta.title,
    description: ProjectCargoQatarData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <ProjectCargoQatar />;
}
