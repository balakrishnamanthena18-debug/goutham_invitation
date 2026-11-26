import { notFound } from "next/navigation";
import { DesignStudio } from "@/components/dev/DesignStudio";

export const metadata = {
  title: "Wedding Design Studio (Dev)",
  robots: { index: false, follow: false },
};

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <DesignStudio />;
}
