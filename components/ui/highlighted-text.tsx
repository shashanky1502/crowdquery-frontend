interface HighlightedTextProps {
    text: string
    highlight: string
}

export function HighlightedText({ text, highlight }: HighlightedTextProps) {
    if (!highlight.trim()) {
        return <span>{text}</span>
    }

    const regex = new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    const parts = text.split(regex)

    return (
        <span>
            {parts.map((part, i) =>
                regex.test(part) ? (
                    <mark key={i} className="bg-yellow-200 dark:bg-yellow-800 px-0 rounded">
                        {part}
                    </mark>
                ) : (
                    <span key={i}>{part}</span>
                )
            )}
        </span>
    )
}