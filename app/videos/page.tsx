import VideosIndexClient from "@/components/videos-index-client";
import { getAllVideoSetlistsServer } from "@/lib/video-setlists-server";

export const dynamic = "force-dynamic";

export default function VideosPage() {
  const setlists = getAllVideoSetlistsServer();
  return <VideosIndexClient initialSetlists={setlists} />;
}
