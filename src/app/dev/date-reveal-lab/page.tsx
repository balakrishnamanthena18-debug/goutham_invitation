import { notFound } from "next/navigation";
import { DateRevealLab } from "@/components/dev/DateRevealLab";

export const metadata = {
  title: "Date Reveal Laboratory (Dev)",
  robots: { index: false, follow: false },
};

export default function DateRevealLabPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <DateRevealLab />;
}
