import { Suspense } from "react"
import { ChannelContent } from "@/components/channel/channel-content"
import { ChannelSkeleton } from "@/components/channel/channel-skeleton"
import { ProtectedRoute } from "@/components/auth/protected-route"

interface ChannelPageProps {
  params: {
    channelCode: string
  }
}

export default async function ChannelPage({ params }: ChannelPageProps) {
  const resolvedParams = await params;
  return (
    <ProtectedRoute>
      <Suspense fallback={<ChannelSkeleton />}>
        <ChannelContent channelCode={resolvedParams.channelCode} />
      </Suspense>
    </ProtectedRoute>
  )
}
