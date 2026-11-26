import { notFound } from "next/navigation";
import { VenueLab } from "@/components/dev/VenueLab";

export const metadata = {
  title: "Venue Laboratory (Dev)",
  robots: { index: false, follow: false },
};

export default function VenueLabPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <VenueLab />;
}
