"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/layout/navbar"
import { useAuth } from "@/components/providers/auth-provider"
import { userApi } from "@/lib/api/users"
import { questionApi } from "@/lib/api/questions"
import { commentApi } from "@/lib/api/comments"
import type { Question, Comment } from "@/types/api"
import { User, Edit2, Check, X, Upload, MessageSquare, MessageCircle, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { QuestionCard } from "@/components/question/question-card"
import { CommentCard } from "@/components/comment/comment-card"

export function ProfileContent() {
    const { user, refreshUser } = useAuth()
    const [isEditingUsername, setIsEditingUsername] = useState(false)
    const [newUsername, setNewUsername] = useState("")
    const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>()
    const [loading, setLoading] = useState(false)
    const [userQuestions, setUserQuestions] = useState<Question[]>([])
    const [userComments, setUserComments] = useState<Comment[]>([])
    const [questionsLoading, setQuestionsLoading] = useState(false)
    const [commentsLoading, setCommentsLoading] = useState(false)
    const [loadingMoreQuestions, setLoadingMoreQuestions] = useState(false)
    const [loadingMoreComments, setLoadingMoreComments] = useState(false)
    const [hasMoreQuestions, setHasMoreQuestions] = useState(true)
    const [hasMoreComments, setHasMoreComments] = useState(true)
    const [questionsOffset, setQuestionsOffset] = useState(0)
    const [commentsOffset, setCommentsOffset] = useState(0)
    const { toast } = useToast()

    const LIMIT = 20

    useEffect(() => {
        if (user) {
            setNewUsername(user.anonymousUsername)
            loadUserQuestions()
            loadUserComments()
        }
    }, [user])

    useEffect(() => {
        if (newUsername && newUsername !== user?.anonymousUsername) {
            checkUsernameAvailability()
        } else {
            setUsernameAvailable(null)
        }
    }, [newUsername, user?.anonymousUsername])

    const checkUsernameAvailability = async () => {
        if (!newUsername.trim() || newUsername === user?.anonymousUsername) return

        try {
            const result = await userApi.checkUsername(newUsername.trim())
            setUsernameAvailable(result)
            console.log("Username availability:", result)
            console.log("New username:", newUsername.trim())
        } catch (error) {
            setUsernameAvailable(false)
        }
    }

    const loadUserQuestions = async () => {
        setQuestionsLoading(true)
        try {
            const data = await questionApi.getUserQuestions({
                limit: LIMIT,
                offset: 0,
            })
            setUserQuestions(data.data)
            setHasMoreQuestions(data.data.length === LIMIT)
            setQuestionsOffset(LIMIT)
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to load your questions",
                variant: "destructive",
            })
        } finally {
            setQuestionsLoading(false)
        }
    }

    const loadMoreQuestions = async () => {
        setLoadingMoreQuestions(true)
        try {
            const data = await questionApi.getUserQuestions({
                limit: LIMIT,
                offset: questionsOffset,
            })
            setUserQuestions(prev => [...prev, ...data.data])
            setHasMoreQuestions(data.data.length === LIMIT)
            setQuestionsOffset(prev => prev + LIMIT)
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to load more questions",
                variant: "destructive",
            })
        } finally {
            setLoadingMoreQuestions(false)
        }
    }

    const loadUserComments = async () => {
        setCommentsLoading(true)
        try {
            const data = await commentApi.getUserComments({
                limit: LIMIT,
                offset: 0,
            })
            setUserComments(data.data)
            setHasMoreComments(data.data.length === LIMIT)
            setCommentsOffset(LIMIT)
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to load your comments",
                variant: "destructive",
            })
        } finally {
            setCommentsLoading(false)
        }
    }

    const loadMoreComments = async () => {
        setLoadingMoreComments(true)
        try {
            const data = await commentApi.getUserComments({
                limit: LIMIT,
                offset: commentsOffset,
            })
            setUserComments(prev => [...prev, ...data.data])
            setHasMoreComments(data.data.length === LIMIT)
            setCommentsOffset(prev => prev + LIMIT)
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to load more comments",
                variant: "destructive",
            })
        } finally {
            setLoadingMoreComments(false)
        }
    }

    const handleUsernameUpdate = async () => {
        if (!newUsername.trim() || !usernameAvailable) return

        setLoading(true)
        try {
            await userApi.updateUsername(newUsername.trim())
            await refreshUser()
            setIsEditingUsername(false)
            toast({
                title: "Success",
                description: "Username updated successfully!",
            })
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to update username",
                variant: "destructive",
            })
        } finally {
            setLoading(false)
        }
    }

    const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (!file) return

        const formData = new FormData()
        formData.append("avatar", file)

        setLoading(true)
        try {
            await userApi.uploadAvatar(formData)
            await refreshUser()
            toast({
                title: "Success",
                description: "Avatar updated successfully!",
            })
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to update avatar",
                variant: "destructive",
            })
        } finally {
            setLoading(false)
        }
    }

    if (!user) return null

    return (
        <>
            <Navbar />
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto">
                    {/* Profile Header */}
                    <Card className="mb-8">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Profile Settings
                            </CardTitle>
                            <CardDescription>Manage your profile information and preferences</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Avatar Section */}
                            <div className="flex items-center gap-6">
                                <div className="relative">
                                    <Avatar className="h-20 w-20">
                                        <AvatarImage src={user.avatarUrl || "/placeholder.svg"} alt={user.anonymousUsername} />
                                        <AvatarFallback className="text-lg">
                                            {user.anonymousUsername.charAt(0).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                    <label
                                        htmlFor="avatar-upload"
                                        className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700 transition-colors"
                                    >
                                        <Upload className="h-3 w-3" />
                                    </label>
                                    <input
                                        id="avatar-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleAvatarUpload}
                                        className="hidden"
                                    />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold">{user.anonymousUsername}</h3>
                                    <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
                                    <Badge variant="secondary" className="mt-1">
                                        {user.role}
                                    </Badge>
                                </div>
                            </div>

                            {/* Username Section */}
                            <div className="space-y-2">
                                <Label htmlFor="username">Anonymous Username</Label>
                                {isEditingUsername ? (
                                    <div className="flex items-center gap-2">
                                        <Input
                                            id="username"
                                            value={newUsername}
                                            onChange={(e) => setNewUsername(e.target.value)}
                                            placeholder="Enter new username"
                                            className={
                                                usernameAvailable === false
                                                    ? "border-red-500"
                                                    : usernameAvailable === true
                                                        ? "border-green-500"
                                                        : ""
                                            }
                                        />
                                        <Button
                                            size="sm"
                                            onClick={handleUsernameUpdate}
                                            disabled={loading || !usernameAvailable || !newUsername.trim()}
                                        >
                                            <Check className="h-4 w-4" />
                                        </Button>
                                        <Button size="sm" variant="outline" onClick={() => setIsEditingUsername(false)}>
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        <Input value={user.anonymousUsername} disabled />
                                        <Button size="sm" variant="outline" onClick={() => setIsEditingUsername(true)}>
                                            <Edit2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                )}
                                {usernameAvailable === false && <p className="text-sm text-red-600">Username is not available</p>}
                                {usernameAvailable === true && <p className="text-sm text-green-600">Username is available</p>}
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Your username is how others see you in channels. It should be 3-20 characters long.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Activity Tabs */}
                    <Tabs defaultValue="questions" className="space-y-6">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="questions" className="flex items-center gap-2">
                                <MessageSquare className="h-4 w-4" />
                                My Questions
                            </TabsTrigger>
                            <TabsTrigger value="comments" className="flex items-center gap-2">
                                <MessageCircle className="h-4 w-4" />
                                My Comments
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="questions">
                            {questionsLoading ? (
                                <div className="space-y-4">
                                    {[...Array(3)].map((_, i) => (
                                        <Card key={i} className="animate-pulse">
                                            <CardHeader>
                                                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="h-20 bg-gray-200 rounded"></div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            ) : userQuestions.length === 0 ? (
                                <Card className="text-center py-12">
                                    <CardContent>
                                        <MessageSquare className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                                        <h3 className="text-lg font-semibold mb-2">No questions yet</h3>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            You haven't asked any questions yet. Join a channel and start asking!
                                        </p>
                                    </CardContent>
                                </Card>
                            ) : (
                                <div className="space-y-4">
                                    {userQuestions.map((question) => (
                                        <QuestionCard
                                            key={question.id}
                                            question={question}
                                            showChannel
                                            onQuestionDeleted={loadUserQuestions}
                                        />
                                    ))}

                                    {/* Load More Questions Button */}
                                    {hasMoreQuestions && (
                                        <div className="flex justify-center pt-6">
                                            <Button
                                                variant="outline"
                                                onClick={loadMoreQuestions}
                                                disabled={loadingMoreQuestions}
                                                className="w-full max-w-xs"
                                            >
                                                {loadingMoreQuestions ? (
                                                    <>
                                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                                        Loading...
                                                    </>
                                                ) : (
                                                    "Load More Questions"
                                                )}
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </TabsContent>

                        <TabsContent value="comments">
                            {commentsLoading ? (
                                <div className="space-y-4">
                                    {[...Array(3)].map((_, i) => (
                                        <Card key={i} className="animate-pulse">
                                            <CardHeader>
                                                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="h-16 bg-gray-200 rounded"></div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            ) : userComments.length === 0 ? (
                                <Card className="text-center py-12">
                                    <CardContent>
                                        <MessageCircle className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                                        <h3 className="text-lg font-semibold mb-2">No comments yet</h3>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            You haven't commented on any questions yet. Join the conversation!
                                        </p>
                                    </CardContent>
                                </Card>
                            ) : (
                                <div className="space-y-4">
                                    {userComments.map((comment) => (
                                        <CommentCard key={comment.id} comment={comment} showQuestion onCommentUpdated={() => loadUserComments(
                                        )} onCommentDeleted={() => loadUserComments()} />
                                    ))}

                                    {/* Load More Comments Button */}
                                    {hasMoreComments && (
                                        <div className="flex justify-center pt-6">
                                            <Button
                                                variant="outline"
                                                onClick={loadMoreComments}
                                                disabled={loadingMoreComments}
                                                className="w-full max-w-xs"
                                            >
                                                {loadingMoreComments ? (
                                                    <>
                                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                                        Loading...
                                                    </>
                                                ) : (
                                                    "Load More Comments"
                                                )}
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </>
    )
}