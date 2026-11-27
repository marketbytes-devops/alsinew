import ProjectCargoSaudi from "@/views/LandingPage/ProjectCargoSaudi";
import ProjectCargoSaudiData from "@/views/LandingPage/ProjectCargoSaudiData.js";

export const metadata = {
  title: {
    absolute: ProjectCargoSaudiData.meta.title,
  },
  description: ProjectCargoSaudiData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/project-cargo-services-in-saudi-arabia",
  },
  openGraph: {
    title: ProjectCargoSaudiData.meta.title,
    description: ProjectCargoSaudiData.meta.description,
    url: "https://www.alsiglobal.com/project-cargo-services-in-saudi-arabia",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: ProjectCargoSaudiData.meta.title,
    description: ProjectCargoSaudiData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <ProjectCargoSaudi />;
}
