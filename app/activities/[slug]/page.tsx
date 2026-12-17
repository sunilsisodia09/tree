
import { notFound } from "next/navigation";
import ActivityDetail, {
  activityData,
  type ActivitySlug,
} from "@/components/Activities/ActivityDetail";
import "../activities.css";

export default async function ActivitySlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!Object.prototype.hasOwnProperty.call(activityData, slug)) {
    notFound();
  }

  return <ActivityDetail slug={slug as ActivitySlug} />;
}
