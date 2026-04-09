import { redirect } from "next/navigation";
import { getCurrentUserId } from "@/data/auth";
import { getLinksByUser } from "@/data/links";
import { DashboardContent } from "@/components/DashboardContent";

function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default async function DashboardPage() {
  const userId = await getCurrentUserId();
  if (!userId) {
    redirect("/");
  }

  const links = await getLinksByUser(userId);

  // Format dates on server to avoid hydration mismatch
  const formattedLinks = links.map((link: any) => ({
    ...link,
    formattedUpdatedAt: formatDate(link.updatedAt),
  }));

  return <DashboardContent initialLinks={formattedLinks} />;
}
