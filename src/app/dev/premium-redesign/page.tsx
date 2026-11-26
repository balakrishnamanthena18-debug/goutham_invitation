import { notFound } from "next/navigation";
import { PremiumRedesignStudio } from "@/components/dev/premium/PremiumRedesignStudio";

export const metadata = {
  title: "Premium Redesign Preview (Dev)",
  robots: { index: false, follow: false },
};

export default function PremiumRedesignPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <PremiumRedesignStudio />;
}
