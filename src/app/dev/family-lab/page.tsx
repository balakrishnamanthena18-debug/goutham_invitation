import { notFound } from "next/navigation";
import { FamilyLab } from "@/components/dev/FamilyLab";

export const metadata = {
  title: "Family Laboratory (Dev)",
  robots: { index: false, follow: false },
};

export default function FamilyLabPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <FamilyLab />;
}
