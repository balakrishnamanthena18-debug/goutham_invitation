import { notFound } from "next/navigation";
import { RitualsLab } from "@/components/dev/RitualsLab";

export const metadata = {
  title: "Rituals Laboratory (Dev)",
  robots: { index: false, follow: false },
};

export default function RitualsLabPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <RitualsLab />;
}
