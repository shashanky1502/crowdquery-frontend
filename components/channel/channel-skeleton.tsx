import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Navbar } from "@/components/layout/navbar"

export function ChannelSkeleton() {
    return (
        <div>
            <Navbar />
            <div className="container mx-auto px-4 py-8">
                {/* Channel Header Skeleton */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <div className="h-16 w-16 bg-gray-200 rounded-full animate-pulse"></div>
                        <div>
                            <div className="h-8 bg-gray-200 rounded w-48 mb-2 animate-pulse"></div>
                            <div className="flex items-center gap-2">
                                <div className="h-6 bg-gray-200 rounded w-20 animate-pulse"></div>
                                <div className="h-6 bg-gray-200 rounded w-6 animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
                        <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
                    </div>
                </div>

                {/* Tabs Skeleton */}
                <div className="h-10 bg-gray-200 rounded w-full mb-6 animate-pulse"></div>

                {/* Content Skeleton */}
                <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                        <Card key={i} className="animate-pulse">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
                                        <div>
                                            <div className="h-4 bg-gray-200 rounded w-32 mb-1"></div>
                                            <div className="h-3 bg-gray-200 rounded w-24"></div>
                                        </div>
                                    </div>
                                    <div className="h-6 bg-gray-200 rounded w-16"></div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                    <div className="h-20 bg-gray-200 rounded w-full mt-4"></div>
                                </div>
                                <div className="flex items-center justify-between mt-4">
                                    <div className="flex gap-2">
                                        <div className="h-8 bg-gray-200 rounded w-16"></div>
                                        <div className="h-8 bg-gray-200 rounded w-16"></div>
                                    </div>
                                    <div className="h-8 bg-gray-200 rounded w-20"></div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    )
}
