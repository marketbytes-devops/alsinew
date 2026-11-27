import ProjectCargoIndia from "@/views/LandingPage/ProjectCargoIndia";
import ProjectCargoIndiaData from "@/views/LandingPage/ProjectCargoIndiaData.js";

export const metadata = {
  title: {
    absolute: ProjectCargoIndiaData.meta.title,
  },
  description: ProjectCargoIndiaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/project-cargo-services-in-india",
  },
  openGraph: {
    title: ProjectCargoIndiaData.meta.title,
    description: ProjectCargoIndiaData.meta.description,
    url: "https://www.alsiglobal.com/project-cargo-services-in-india",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: ProjectCargoIndiaData.meta.title,
    description: ProjectCargoIndiaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <ProjectCargoIndia />;
}
