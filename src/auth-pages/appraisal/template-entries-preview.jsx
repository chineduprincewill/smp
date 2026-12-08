import { useMemo } from 'react'

    /* ─────────────────────────────────────────────────────────────
    groupFields — same as before: category → captions + groups
    ───────────────────────────────────────────────────────────── */
function groupFields(rows, { includeDisabled = false } = {}) {
    const visible = includeDisabled ? rows : rows.filter((r) => r.status === 1)
    const isCaption = (f) => f.field_type === 'caption'
    const categoryMap = new Map()

    for (const row of visible) {
        if (!categoryMap.has(row.category)) {
        categoryMap.set(row.category, { captions: [], titleMap: new Map() })
        }
        const bucket = categoryMap.get(row.category)
        if (isCaption(row)) {
        bucket.captions.push(row)
        } else {
        if (!bucket.titleMap.has(row.field_title)) {
            bucket.titleMap.set(row.field_title, [])
        }
        bucket.titleMap.get(row.field_title).push(row)
        }
    }

    const result = []

    for (const [category, bucket] of categoryMap) {
        const captions = [...bucket.captions].sort((a, b) => {
        if (a.field_order !== b.field_order) return a.field_order - b.field_order
        return a.id - b.id
        })

        const groups = []
        for (const [field_title, fields] of bucket.titleMap) {
        const sorted = [...fields].sort((a, b) => {
            if (a.field_order !== b.field_order) return a.field_order - b.field_order
            return a.id - b.id
        })
        groups.push({
            key: `${category}::${field_title}`,
            category,
            field_title,
            fields: sorted,
        })
        }

        groups.sort((a, b) => {
        const aFirst = a.fields[0]
        const bFirst = b.fields[0]
        if (!aFirst || !bFirst) return 0
        if (aFirst.field_order !== bFirst.field_order) {
            return aFirst.field_order - bFirst.field_order
        }
        return aFirst.id - bFirst.id
        })

        result.push({ category, captions, groups })
    }

    result.sort((a, b) => {
        const aFirst = a.captions[0] ?? a.groups[0]?.fields[0]
        const bFirst = b.captions[0] ?? b.groups[0]?.fields[0]
        if (!aFirst || !bFirst) return 0
        if (aFirst.field_order !== bFirst.field_order) {
        return aFirst.field_order - bFirst.field_order
        }
        return aFirst.id - bFirst.id
    })

    return result
}

/* ─────────────────────────────────────────────────────────────
   Format a single value for display
   ───────────────────────────────────────────────────────────── */
function formatValue(field, value) {
    if (value === undefined || value === null || value === '') {
        return <span className="text-muted-foreground italic">Not answered</span>
    }

    switch (field.field_type) {
        case 'checkbox':
        return value === '1' || value === 1 || value === true ? 'Yes' : 'No'

        case 'date': {
        const d = new Date(String(value).replace(' ', 'T'))
        return isNaN(d.getTime()) ? value : d.toLocaleDateString()
        }

        case 'select':
        case 'radio':
        case 'multiselect':
        // If multiple values are comma-separated, render as chips
        if (String(value).includes(',')) {
            return (
            <div className="flex flex-wrap gap-1">
                {String(value)
                .split(',')
                .map((v) => v.trim())
                .filter(Boolean)
                .map((v) => (
                    <span
                    key={v}
                    className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-xs"
                    >
                    {v}
                    </span>
                ))}
            </div>
            )
        }
        return String(value)

        default:
        return String(value)
    }
}

/* ─────────────────────────────────────────────────────────────
   The read-only preview
   ───────────────────────────────────────────────────────────── */
export default function TemplateEntriesPreview({ data = [], values = {} }) {
    const categories = useMemo(() => groupFields(data, { includeDisabled: true }), [data])

    if (categories.length === 0) {
        return (
        <p className="text-sm text-muted-foreground py-8 text-center">
            No entries to display.
        </p>
        )
    }

    return (
        <div className="w-full grid gap-8">
        {categories.map((cat) => (
            <section key={cat.category} className="grid gap-4">
            {/* Category heading */}
            <header className="border-b pb-2">
                <h2 className="text-lg font-semibold tracking-tight">{cat.category}</h2>
            </header>

            {/* Captions for this category (rendered as sub-headers) */}
            {cat.captions.map((caption) => (
                <div key={caption.id} className="rounded-2xl bg-brand/10 px-4 py-2">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-brand">
                    {caption.field_text}
                </h3>
                {caption.field_note && (
                    <p className="text-xs text-muted-foreground mt-0.5">
                    {caption.field_note}
                    </p>
                )}
                </div>
            ))}

            {/* Field groups — each field_title becomes its own block */}
            {cat.groups.map((group) => {
                // Filter out label-only rows ("none") — their text becomes the group header
                const inputFields = group.fields.filter(
                (f) => f.field_type !== 'none' && f.field_type !== 'caption'
                )
                const noneRows = group.fields.filter((f) => f.field_type === 'none')

                if (inputFields.length === 0 && noneRows.length === 0) return null

                return (
                <div key={group.key} className="grid gap-2">
                    {/* field_title as the block header */}
                    <h3 className="text-sm font-medium text-foreground">
                    {group.field_title}
                    </h3>

                    {/* "none" rows render as their own labeled lines */}
                    {noneRows.map((row) => (
                    <div
                        key={row.id}
                        className="grid grid-cols-1 sm:grid-cols-[minmax(0,220px)_1fr] gap-1 sm:gap-3 text-sm"
                    >
                        <dt className="text-muted-foreground">{row.field_text}</dt>
                        <dd className="text-foreground">
                        {formatValue(row, values[row.id])}
                        </dd>
                    </div>
                    ))}

                    {/* Key/value pairs for actual inputs */}
                    {inputFields.length > 0 && (
                    <dl className="grid gap-2 rounded-2xl border bg-card p-4">
                        {inputFields.map((field) => (
                        <div
                            key={field.id}
                            className="grid grid-cols-1 sm:grid-cols-[minmax(0,220px)_1fr] gap-1 sm:gap-3 text-sm"
                        >
                            <dt className="text-muted-foreground">
                            {field.field_text}
                            {field.field_note && (
                                <span className="block text-[11px] italic">
                                {field.field_note}
                                </span>
                            )}
                            </dt>
                            <dd className="text-foreground break-words">
                            {formatValue(field, values[field.id])}
                            </dd>
                        </div>
                        ))}
                    </dl>
                    )}
                </div>
                )
            })}
            </section>
        ))}
        </div>
    )
}