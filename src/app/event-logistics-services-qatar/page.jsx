import EventLogisticsServicesQatar from "@/views/LandingPage/EventLogisticsServicesQatar";
import EventLogisticsServicesQatarData from "@/views/LandingPage/EventLogisticsServicesQatarData.js";

export const metadata = {
  title: {
    absolute: EventLogisticsServicesQatarData.meta.title,
  },
  description: EventLogisticsServicesQatarData.meta.description,
  alternates: {
    canonical: "https://www.alsiglobal.com/event-logistics-services-qatar",
  },
  openGraph: {
    title: EventLogisticsServicesQatarData.meta.title,
    description: EventLogisticsServicesQatarData.meta.description,
    url: "https://www.alsiglobal.com/event-logistics-services-qatar",
    images: ["/images/og-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: EventLogisticsServicesQatarData.meta.title,
    description: EventLogisticsServicesQatarData.meta.description,
    images: ["/images/og-preview.jpg"],
  },
};

export default function Page() {
  return <EventLogisticsServicesQatar />;
}
