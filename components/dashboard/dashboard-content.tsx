"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/layout/navbar"
import { channelApi } from "@/lib/api/channels"
import type { Channel } from "@/types/api"
import { Users, Plus } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { CreateChannelDialog } from "@/components/channel/create-channel-dialog"
import { JoinChannelDialog } from "@/components/channel/join-channel-dialog"
import { SearchBar } from "@/components/ui/search-bar"
import { ChannelCard } from "./channel-card"
import { NoChannelsEmptyState, NoSearchResultsEmptyState } from "./channel-empty-states"
import { useSearch } from "@/hooks/use-search"
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton"

export function DashboardContent() {
  const [channels, setChannels] = useState<Channel[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateChannel, setShowCreateChannel] = useState(false)
  const [showJoinChannel, setShowJoinChannel] = useState(false)
  const { toast } = useToast()

  const {
    searchTerm,
    debouncedSearchTerm,
    filteredItems,
    clearSearch,
    handleSearchChange,
  } = useSearch(
    channels,
    (channel) => [channel.name, channel.channelCode]
  )

  useEffect(() => {
    loadChannels()
  }, []);

  const loadChannels = async () => {
    try {
      const data = await channelApi.getJoinedChannels()
      setChannels(data)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load channels",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleChannelCreated = () => {
    loadChannels()
    setShowCreateChannel(false)
  }

  const handleChannelJoined = () => {
    loadChannels()
    setShowJoinChannel(false)
  }

  if (loading) {
    return <DashboardSkeleton />
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-8">
          <div className="flex-1">
            <h1 className="text-3xl font-bold">My Channels</h1>
            <p className="text-gray-600 dark:text-gray-400">Channels you've joined or created</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => setShowCreateChannel(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Channel
            </Button>
            <Button variant="outline" onClick={() => setShowJoinChannel(true)}>
              <Users className="h-4 w-4 mr-2" />
              Join Channel
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        {channels.length > 0 && (
          <div className="mb-6">
            <SearchBar
              placeholder="Search joined channels by name or code..."
              value={searchTerm}
              onChange={handleSearchChange}
              onClear={clearSearch}
            />
            {debouncedSearchTerm && (
              <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Found {filteredItems.length} channel{filteredItems.length !== 1 ? 's' : ''} matching "{debouncedSearchTerm}"
              </div>
            )}
          </div>
        )}

        {/* Content Section */}
        {channels.length === 0 ? (
          <NoChannelsEmptyState
            onCreateChannel={() => setShowCreateChannel(true)}
            onJoinChannel={() => setShowJoinChannel(true)}
          />
        ) : filteredItems.length === 0 ? (
          <NoSearchResultsEmptyState
            searchTerm={debouncedSearchTerm}
            onClearSearch={clearSearch}
          />
        ) : (
          <>
            {/* Results Summary */}
            {debouncedSearchTerm && (
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {filteredItems.length} of {channels.length} channels
                </span>
                {filteredItems.length !== channels.length && (
                  <Button variant="ghost" size="sm" onClick={clearSearch}>
                    Show all channels
                  </Button>
                )}
              </div>
            )}

            {/* Channels Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((channel) => (
                <ChannelCard
                  key={channel.id}
                  channel={channel}
                  searchTerm={debouncedSearchTerm}
                  onChannelLeft={(channelId) => {
                    setChannels(prev => prev.filter(c => c.id !== channelId))
                  }}
                  onChannelDeleted={(channelId) => {
                    setChannels(prev => prev.filter(c => c.id !== channelId))
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <CreateChannelDialog
        open={showCreateChannel}
        onOpenChange={setShowCreateChannel}
        onChannelCreated={handleChannelCreated}
      />
      <JoinChannelDialog
        open={showJoinChannel}
        onOpenChange={setShowJoinChannel}
        onChannelJoined={handleChannelJoined}
      />
    </>
  )
}