import { useState, useMemo, useCallback, useEffect } from "react"

function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value)

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value)
        }, delay)

        return () => {
            clearTimeout(handler)
        }
    }, [value, delay])

    return debouncedValue
}

export function useSearch<T>(
    items: T[],
    searchFields: (item: T) => string[],
    delay: number = 300
) {
    const [searchTerm, setSearchTerm] = useState("")

    const debouncedSearchTerm = useDebounce(searchTerm, delay)

    const filteredItems = useMemo(() => {
        if (!debouncedSearchTerm.trim()) return items

        const lowercaseSearch = debouncedSearchTerm.toLowerCase()
        return items.filter(item =>
            searchFields(item).some(field =>
                field.toLowerCase().includes(lowercaseSearch)
            )
        )
    }, [items, debouncedSearchTerm, searchFields])

    const clearSearch = useCallback(() => {
        setSearchTerm("")
    }, [])

    const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value)
    }, [])

    return {
        searchTerm,
        debouncedSearchTerm,
        filteredItems,
        clearSearch,
        handleSearchChange,
    }
}