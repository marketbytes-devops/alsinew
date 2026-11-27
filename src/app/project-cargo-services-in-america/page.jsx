import ProjectCargoAmerica from "@/views/LandingPage/ProjectCargoAmerica";
import ProjectCargoAmericaData from "@/views/LandingPage/ProjectCargoAmericaData.js";

export const metadata = {
  title: {
    absolute: ProjectCargoAmericaData.meta.title,
  },
  description: ProjectCargoAmericaData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/project-cargo-services-in-america",
  },
  openGraph: {
    title: ProjectCargoAmericaData.meta.title,
    description: ProjectCargoAmericaData.meta.description,
    url: "https://www.alsiglobal.com/project-cargo-services-in-america",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: ProjectCargoAmericaData.meta.title,
    description: ProjectCargoAmericaData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <ProjectCargoAmerica />;
}
