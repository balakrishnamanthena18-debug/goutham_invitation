import { notFound } from "next/navigation";
import { SacredBeginningLab } from "@/components/dev/SacredBeginningLab";

export const metadata = {
  title: "Sacred Beginning Laboratory (Dev)",
  robots: { index: false, follow: false },
};

export default function SacredBeginningLabPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <SacredBeginningLab />;
}
