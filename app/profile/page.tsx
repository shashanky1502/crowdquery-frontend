import { Suspense } from "react"
import { ProfileContent } from "@/components/profile/profile-content"
import { ProfileSkeleton } from "@/components/profile/profile-skeleton"
import { ProtectedRoute } from "@/components/auth/protected-route"

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <Suspense fallback={<ProfileSkeleton />}>
        <ProfileContent />
      </Suspense>
    </ProtectedRoute>
  )
}
