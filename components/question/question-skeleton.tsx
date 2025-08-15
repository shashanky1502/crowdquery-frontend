import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Navbar } from "@/components/layout/navbar"

export function QuestionSkeleton() {
    return (
        <div>
            <Navbar />
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto">
                    {/* Back Button Skeleton */}
                    <div className="h-10 bg-gray-200 rounded w-32 mb-6 animate-pulse"></div>

                    {/* Question Card Skeleton */}
                    <Card className="mb-8 animate-pulse">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
                                    <div>
                                        <div className="h-4 bg-gray-200 rounded w-32 mb-1"></div>
                                        <div className="h-3 bg-gray-200 rounded w-24"></div>
                                    </div>
                                </div>
                                <div className="h-6 bg-gray-200 rounded w-20"></div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <div className="h-4 bg-gray-200 rounded w-full"></div>
                                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                            </div>

                            {/* Image Placeholders */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="h-48 bg-gray-200 rounded-lg"></div>
                                <div className="h-48 bg-gray-200 rounded-lg"></div>
                            </div>

                            {/* Actions Skeleton */}
                            <div className="flex items-center justify-between pt-4">
                                <div className="flex items-center gap-4">
                                    <div className="h-8 bg-gray-200 rounded w-16"></div>
                                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                                </div>
                                <div className="h-10 bg-gray-200 rounded w-32"></div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Comments Section Skeleton */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="h-6 bg-gray-200 rounded w-32 animate-pulse"></div>
                        </div>

                        <div className="space-y-4">
                            {[...Array(3)].map((_, i) => (
                                <Card key={i} className="animate-pulse">
                                    <CardHeader>
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
                                            <div>
                                                <div className="h-4 bg-gray-200 rounded w-32 mb-1"></div>
                                                <div className="h-3 bg-gray-200 rounded w-24"></div>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-2">
                                            <div className="h-4 bg-gray-200 rounded w-full"></div>
                                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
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
            </div>
        </div>
    )
}
