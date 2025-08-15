import { Suspense } from "react";
import { PublicProfileContent } from "@/components/profile/PublicProfileContent";
import { PublicProfileSkeleton } from "@/components/profile/PublicProfileSkeleton";
import { Navbar } from "@/components/layout/navbar";

interface PublicProfilePageProps {
  params: {
    username: string;
  };
}

export default async function PublicProfilePage({ params }: PublicProfilePageProps) {
  const resolvedParams = await params;
  return (
    <div>
      <Navbar />
      <Suspense fallback={<PublicProfileSkeleton />}>
        <PublicProfileContent username={resolvedParams.username} />
      </Suspense>
    </div>
  );
}
