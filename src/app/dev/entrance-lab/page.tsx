import { notFound } from "next/navigation";
import { EntranceLab } from "@/components/dev/EntranceLab";

export const metadata = {
  title: "Entrance Laboratory (Dev)",
  robots: { index: false, follow: false },
};

export default function EntranceLabPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <EntranceLab />;
}
