"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { pollApi } from "@/lib/api/polls"
import { useToast } from "@/hooks/use-toast"
import { Loader2, Plus, X, BarChart3 } from "lucide-react"

interface CreatePollDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    channelCode: string
    onPollCreated?: () => void
}

export function CreatePollDialog({ open, onOpenChange, channelCode, onPollCreated }: CreatePollDialogProps) {
    const [question, setQuestion] = useState("")
    const [options, setOptions] = useState<string[]>(["", ""])
    const [expiryHours, setExpiryHours] = useState<number>(24)
    const [loading, setLoading] = useState(false)
    const { toast } = useToast()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const validOptions = options.filter((opt) => opt.trim())
        if (!question.trim() || validOptions.length < 2) {
            toast({
                title: "Error",
                description: "Please provide a question and at least 2 options",
                variant: "destructive",
            })
            return
        }

        setLoading(true)
        try {
            await pollApi.createPoll({
                question: question.trim(),
                channelCode,
                options: validOptions,
                expiryHours,
            })

            toast({
                title: "Success",
                description: "Poll created successfully!",
            })

            setQuestion("")
            setOptions(["", ""])
            setExpiryHours(24)
            onPollCreated?.()
            onOpenChange(false)
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to create poll",
                variant: "destructive",
            })
        } finally {
            setLoading(false)
        }
    }

    const addOption = () => {
        if (options.length < 10) {
            setOptions([...options, ""])
        }
    }

    const removeOption = (index: number) => {
        if (options.length > 2) {
            setOptions(options.filter((_, i) => i !== index))
        }
    }

    const updateOption = (index: number, value: string) => {
        const newOptions = [...options]
        newOptions[index] = value
        setOptions(newOptions)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle>Create a Poll</DialogTitle>
                    <DialogDescription>
                        Create a poll to gather opinions from the community. Polls can have 2-10 options.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="question">Poll Question</Label>
                            <Textarea
                                id="question"
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                placeholder="What would you like to ask?"
                                className="min-h-[80px]"
                                maxLength={500}
                                required
                            />
                            <p className="text-sm text-gray-600 dark:text-gray-400">{question.length}/500 characters</p>
                        </div>

                        <div className="grid gap-2">
                            <Label>Poll Options</Label>
                            <div className="space-y-2">
                                {options.map((option, index) => (
                                    <div key={index} className="flex gap-2">
                                        <Input
                                            value={option}
                                            onChange={(e) => updateOption(index, e.target.value)}
                                            placeholder={`Option ${index + 1}`}
                                            maxLength={200}
                                            required
                                        />
                                        {options.length > 2 && (
                                            <Button type="button" variant="outline" size="sm" onClick={() => removeOption(index)}>
                                                <X className="h-4 w-4" />
                                            </Button>
                                        )}
                                    </div>
                                ))}
                            </div>
                            {options.length < 10 && (
                                <Button type="button" variant="outline" onClick={addOption} className="w-fit bg-transparent">
                                    <Plus className="h-4 w-4 mr-2" />
                                    Add Option
                                </Button>
                            )}
                            <p className="text-sm text-gray-600 dark:text-gray-400">{options.length}/10 options</p>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="expiry">Poll Duration</Label>
                            <Select value={expiryHours.toString()} onValueChange={(value) => setExpiryHours(Number(value))}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">1 hour</SelectItem>
                                    <SelectItem value="6">6 hours</SelectItem>
                                    <SelectItem value="12">12 hours</SelectItem>
                                    <SelectItem value="24">1 day</SelectItem>
                                    <SelectItem value="48">2 days</SelectItem>
                                    <SelectItem value="72">3 days</SelectItem>
                                    <SelectItem value="168">1 week</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading || !question.trim() || options.filter((opt) => opt.trim()).length < 2}
                        >
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            <BarChart3 className="mr-2 h-4 w-4" />
                            Create Poll
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
