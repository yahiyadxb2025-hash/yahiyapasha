import { PageHero } from "@/components/ui/PageHero";
import { VisitConnect } from "@/components/sections/VisitConnect";

export const metadata = {
  title: "Visit & Connect",
  description:
    "Location, contact details, and visitor information for the Yahiyapasha.com digital repository and dargah.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Visit & Connect"
        title="Reach the Repository"
        subtitle="For visits, queries, and devotional matters, we warmly welcome you to connect with us."
      />
      <VisitConnect />
    </>
  );
}
