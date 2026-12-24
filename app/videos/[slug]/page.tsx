import { notFound } from "next/navigation";
import VideoSetlistPlayer from "@/components/video-setlist-player";
import { loadResolvedVideoSetlist } from "@/lib/video-setlists-server";

export const dynamic = "force-dynamic";

export default async function VideoSetlistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const setlist = loadResolvedVideoSetlist(slug);

  if (!setlist) {
    notFound();
  }

  return <VideoSetlistPlayer initialSetlist={setlist} />;
}
