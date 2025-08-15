"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, X } from "lucide-react"

interface SearchBarProps {
    placeholder?: string
    value: string
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    onClear: () => void
    className?: string
}

export function SearchBar({
    placeholder = "Search...",
    value,
    onChange,
    onClear,
    className = ""
}: SearchBarProps) {
    return (
        <div className={`relative max-w-md ${className}`}>
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="pl-10 pr-10 focus:outline-none focus:ring-0 focus:border-none"
            />
            {value && (
            <Button
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                onClick={onClear}
            >
                <X className="h-4 w-4" />
            </Button>
            )}
        </div>
    )
}