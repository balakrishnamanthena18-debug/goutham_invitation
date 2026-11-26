import { notFound } from "next/navigation";
import { BlessingsLab } from "@/components/dev/BlessingsLab";

export const metadata = {
  title: "Blessings Laboratory (Dev)",
  robots: { index: false, follow: false },
};

export default function BlessingsLabPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <BlessingsLab />;
}
