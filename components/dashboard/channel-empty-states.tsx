"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageSquare, Search } from "lucide-react"

interface NoChannelsEmptyStateProps {
    onCreateChannel: () => void
    onJoinChannel: () => void
}

export function NoChannelsEmptyState({ onCreateChannel, onJoinChannel }: NoChannelsEmptyStateProps) {
    return (
        <Card className="text-center py-12">
            <CardContent>
                <MessageSquare className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No channels yet</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Create your first channel or join an existing one to get started
                </p>
                <div className="flex gap-2 justify-center">
                    <Button onClick={onCreateChannel}>Create Channel</Button>
                    <Button variant="outline" onClick={onJoinChannel}>
                        Join Channel
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}

interface NoSearchResultsEmptyStateProps {
    searchTerm: string
    onClearSearch: () => void
}

export function NoSearchResultsEmptyState({ searchTerm, onClearSearch }: NoSearchResultsEmptyStateProps) {
    return (
        <Card className="text-center py-12">
            <CardContent>
                <Search className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No channels found</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                    No channels match "{searchTerm}". Try a different search term.
                </p>
                <Button variant="outline" onClick={onClearSearch}>
                    Clear Search
                </Button>
            </CardContent>
        </Card>
    )
}