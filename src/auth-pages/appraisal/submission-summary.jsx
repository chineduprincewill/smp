import { useMemo } from 'react'
import { groupFields } from '@/lib/group-fields'
import UserInfo from './user-info'
import { todayLocalISO } from '../../utils/functions'
import { format } from 'date-fns'

/* ─────────────────────────────────────────────────────────────
   Helpers
   ───────────────────────────────────────────────────────────── */

function toNumber(v) {
    if (v === undefined || v === null || v === '') return null
    return isNaN(Number(v)) ? null : Number(v)
}

function round1(n) {
    if (n === null || n === undefined || isNaN(n)) return null
    return Math.round(n * 10) / 10
}

function formatValue(field, value) {
    if (value === undefined || value === null || value === '') {
        return <span className="text-muted-foreground italic">—</span>
    }

    switch (field.field_type) {
        case 'checkbox':
            return value === '1' || value === 1 || value === true ? 'Yes' : 'No'

        case 'date': {
            const d = new Date(String(value).replace(' ', 'T'))
            return isNaN(d.getTime()) ? String(value) : d.toLocaleDateString()
        }

        case 'select':
        case 'radio':
        case 'multiselect':
            if (String(value).includes(',')) {
                return (
                    <span className="inline-flex flex-wrap gap-1">
                        {String(value)
                            .split(',')
                            .map((v) => v.trim())
                            .filter(Boolean)
                            .map((v) => (
                                <span
                                    key={v}
                                    className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[11px]"
                                >
                                    {v}
                                </span>
                            ))}
                    </span>
                )
            }
            return String(value)

        default:
            return String(value)
    }
}

function isAppraiseeRating(f) {
    return String(f.field_text ?? '').trim().toLowerCase() === 'appraisee rating'
}

function isAppraiserRating(f) {
    return String(f.field_text ?? '').trim().toLowerCase() === 'appraiser rating'
}

function isJustification(f) {
    return String(f.field_text ?? '').trim().toLowerCase().includes('justification')
}

/* ─────────────────────────────────────────────────────────────
   Component
   ───────────────────────────────────────────────────────────── */

/**
 * One-page read-only summary of a form submission.
 *
 * @param {Array}  data    - template fields array
 * @param {Object} values  - { [fieldId]: value } map (or API array shape)
 * @param {string} title   - optional document title
 * @param {Object} meta    - optional key/value metadata shown at the top
 * @param {string} footer  - optional footer text
 */
export default function SubmissionSummary({
    user_id,
    data = [],
    values = {},
    title,
    meta,
    footer,
}) {
    // Normalize values to a map (accepts map or array shape)
    const valuesMap = useMemo(() => {
        if (Array.isArray(values)) {
            return Object.fromEntries(
                values
                    .filter((e) => e && e.id != null)
                    .map((e) => [
                        String(e.id),
                        e.field_value == null ? '' : String(e.field_value),
                    ])
            )
        }
        return values ?? {}
    }, [values])

    const categories = useMemo(() => {
        const all = groupFields(data, { includeDisabled: true })

        // Drop categories whose every field is a caption
        return all.filter((cat) => {
            const hasNonCaption =
                cat.groups.some((g) =>
                    g.fields.some((f) => f.field_type !== 'caption')
                ) ||
                cat.captions.length === 0

            return hasNonCaption
        })
    }, [data])

    // Pre-compute per-category totals once, and identify the weighted categories.
    // Weighted categories = every category that has an appraiser rating, in order.
    // 1st weighted category -> × 0.7, 2nd -> × 0.3.
    const categoryStats = useMemo(() => {
        let weightedIndex = 0

        return categories.map((cat) => {
            let appraiseeTotal = 0
            let appraiserTotal = 0
            let hasAppraiseeRating = false
            let hasAppraiserRating = false

            for (const group of cat.groups) {
                for (const f of group.fields) {
                    if (isAppraiseeRating(f)) {
                        const n = toNumber(valuesMap[f.id])
                        if (n !== null) {
                            appraiseeTotal += n
                            hasAppraiseeRating = true
                        }
                    } else if (isAppraiserRating(f)) {
                        const n = toNumber(valuesMap[f.id])
                        if (n !== null) {
                            appraiserTotal += n
                            hasAppraiserRating = true
                        }
                    }
                }
            }

            // Assign weight only to categories that actually have an appraiser rating
            let weight = null
            if (hasAppraiserRating) {
                if (weightedIndex === 0) weight = 0.7
                else if (weightedIndex === 1) weight = 0.3
                weightedIndex += 1
            }

            const weightedAppraiserTotal =
                weight !== null ? round1(appraiserTotal * weight) : null

            return {
                appraiseeTotal,
                appraiserTotal,
                hasAppraiseeRating,
                hasAppraiserRating,
                weight,
                weightedAppraiserTotal,
            }
        })
    }, [categories, valuesMap])

    // Final rating = sum of weighted appraiser totals (only the 0.7 and 0.3 ones)
    const weightedResults = categoryStats
        .map((s) => s.weightedAppraiserTotal)
        .filter((v) => v !== null)

    const finalRating =
        weightedResults.length > 0
            ? round1(weightedResults.reduce((a, b) => a + b, 0))
            : null

    if (categories.length === 0) {
        return (
            <p className="text-sm text-muted-foreground py-8 text-center">
                No entries to display.
            </p>
        )
    }

    return (
        <div className="w-full max-w-4xl mx-auto bg-white text-black p-8 print:p-0">
            {/* Document header */}
            {title && (
                <header className="border-b-2 border-black pb-3 mb-6">
                    <h1 className="flex justify-between items-center text-xl font-semibold tracking-tight">
                        <span>{title}</span>
                        <span className='text-xs text-muted-foreground'>Generated on {format(todayLocalISO(), 'PPP')}</span>
                    </h1>
                </header>
            )}

            {user_id && <UserInfo user_id={user_id} />}

            {/* Optional metadata block */}
            {meta && Object.keys(meta).length > 0 && (
                <section className="mb-6 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2 text-sm">
                    {Object.entries(meta).map(([key, val]) => (
                        <div key={key} className="flex gap-2">
                            <span className="font-medium text-gray-600 min-w-[90px]">
                                {key}:
                            </span>
                            <span className="text-black">{val ?? '—'}</span>
                        </div>
                    ))}
                </section>
            )}

            {/* Categories */}
            <div className="grid gap-6">
                {categories.map((cat, catIndex) => {
                    const stats = categoryStats[catIndex]
                    const {
                        appraiseeTotal,
                        appraiserTotal,
                        hasAppraiseeRating,
                        hasAppraiserRating,
                        weight,
                        weightedAppraiserTotal,
                    } = stats

                    // Show the Final Rating row right after the 2nd weighted category
                    const isSecondWeighted =
                        weight === 0.3 && weightedResults.length >= 2

                    return (
                        <section key={cat.category} className="grid gap-2">
                            {/* Category heading */}
                            <h2 className="font-bold uppercase tracking-wide text-gray-800 border-b border-gray-300 pb-1">
                                {cat.category}
                            </h2>

                            {/* Captions intentionally omitted */}

                            {/* Field groups */}
                            {cat.groups.map((group) => {
                                const groupTitleNorm = String(group.field_title ?? '')
                                    .trim()
                                    .toLowerCase()

                                // "none" rows — suppressed when they duplicate the field_title
                                const noneRows = group.fields.filter((f) => {
                                    if (f.field_type !== 'none') return false
                                    const textNorm = String(f.field_text ?? '')
                                        .trim()
                                        .toLowerCase()
                                    return textNorm !== groupTitleNorm
                                })

                                const appraiseeRatingField = group.fields.find(isAppraiseeRating)
                                const appraiserRatingField = group.fields.find(isAppraiserRating)

                                // Everything that is NOT a rating, caption, or "none" row
                                const contentFields = group.fields.filter(
                                    (f) =>
                                        f.field_type !== 'none' &&
                                        f.field_type !== 'caption' &&
                                        !isAppraiseeRating(f) &&
                                        !isAppraiserRating(f)
                                )

                                // Split: Detail-ish fields (before rating) vs justifications (after rating)
                                const detailFields = contentFields.filter((f) => !isJustification(f))
                                const justificationFields = contentFields.filter(isJustification)

                                const hasRatingFields =
                                    !!appraiseeRatingField || !!appraiserRatingField

                                const hasAnything =
                                    noneRows.length > 0 ||
                                    detailFields.length > 0 ||
                                    justificationFields.length > 0 ||
                                    hasRatingFields

                                if (!hasAnything) return null

                                return (
                                    <div key={group.key} className="mt-2">
                                        {/* Field_title as sub-header */}
                                        <h3 className="text-sm font-bold bg-accent/30 p-2 text-gray-700 mb-1">
                                            {group.field_title}
                                        </h3>

                                        {/* "none" label rows (only when not duplicating the title) */}
                                        {noneRows.map((row) => (
                                            <div
                                                key={row.id}
                                                className="grid grid-cols-[minmax(0,200px)_1fr] gap-2 text-sm py-0.5"
                                            >
                                                <span className="text-gray-600">{row.field_text}</span>
                                                <span>{formatValue(row, valuesMap[row.id])}</span>
                                            </div>
                                        ))}

                                        {/* Detail fields — rendered BEFORE the rating */}
                                        {detailFields.length > 0 && (
                                            <div className="grid gap-0.5">
                                                {detailFields.map((field) => (
                                                    <div
                                                        key={field.id}
                                                        className="grid grid-cols-[minmax(0,200px)_1fr] gap-2 text-sm py-0.5 border-b border-gray-100 last:border-b-0"
                                                    >
                                                        <span className="text-gray-600">
                                                            {field.field_text}
                                                        </span>
                                                        <span className="break-words">
                                                            {formatValue(field, valuesMap[field.id])}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Ratings: appraisee + appraiser side by side */}
                                        {hasRatingFields && (
                                            <div className="grid grid-cols-4 gap-4 mt-2 pt-2 border-t border-gray-200">
                                                <div className="grid gap-0.5 col-span-1">
                                                    <span className="text-[11px] font-medium uppercase tracking-wide text-gray-500">
                                                        Appraisee Rating
                                                    </span>
                                                    <span className="text-sm font-semibold">
                                                        {appraiseeRatingField
                                                            ? formatValue(
                                                                appraiseeRatingField,
                                                                valuesMap[appraiseeRatingField.id]
                                                            )
                                                            : '—'}
                                                    </span>
                                                </div>
                                                <div className="grid gap-0.5">
                                                    <span className="text-[11px] font-medium uppercase tracking-wide text-gray-500">
                                                        Appraiser Rating
                                                    </span>
                                                    <span className="text-sm font-semibold">
                                                        {appraiserRatingField
                                                            ? formatValue(
                                                                appraiserRatingField,
                                                                valuesMap[appraiserRatingField.id]
                                                            )
                                                            : '—'}
                                                    </span>
                                                </div>
                                            </div>
                                        )}

                                        {/* Justification fields — rendered AFTER the rating */}
                                        {justificationFields.length > 0 && (
                                            <div className="grid gap-0.5 mt-2 pt-2 border-t border-gray-200">
                                                {justificationFields.map((field) => (
                                                    <div
                                                        key={field.id}
                                                        className="grid grid-cols-[minmax(0,200px)_1fr] gap-2 text-sm py-0.5 border-b border-gray-100 last:border-b-0"
                                                    >
                                                        <span className="text-gray-600">
                                                            {field.field_text}
                                                        </span>
                                                        <span className="break-words">
                                                            {formatValue(field, valuesMap[field.id])}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )
                            })}

                            {/* Category totals row */}
                            {(hasAppraiseeRating || hasAppraiserRating) && (
                                <div className="mt-3 pt-3 border-t-2 border-gray-400 grid grid-cols-3 gap-4">
                                    <div className="grid gap-0.5">
                                        <span className="text-[11px] font-bold uppercase tracking-wide text-gray-600">
                                            Appraisee Total
                                        </span>
                                        <span className="text-lg font-bold">
                                            {hasAppraiseeRating ? appraiseeTotal : '—'}
                                        </span>
                                    </div>
                                    <div className="grid gap-0.5">
                                        <span className="text-[11px] font-bold uppercase tracking-wide text-gray-600">
                                            Appraiser Total
                                        </span>
                                        <span className="text-lg font-bold">
                                            {hasAppraiserRating ? appraiserTotal : '—'}
                                        </span>
                                    </div>
                                    {weight !== null && (
                                        <div className="grid gap-0.5">
                                            <span className="text-[11px] font-bold uppercase tracking-wide text-gray-600">
                                                Weighted ({weight * 100}%)
                                            </span>
                                            <span className="text-lg font-bold">
                                                {weightedAppraiserTotal}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Final Rating row — after the 2nd weighted category */}
                            {isSecondWeighted && (
                                <div className="mt-4 p-3 rounded-md bg-gray-900 text-white flex items-center justify-between">
                                    <span className="text-xs font-bold uppercase tracking-wide">
                                        Final Rating
                                    </span>
                                    <span className="text-2xl font-extrabold">
                                        {finalRating ?? '—'}
                                    </span>
                                </div>
                            )}
                        </section>
                    )
                })}
            </div>

            {/* Footer */}
            {footer && (
                <footer className="mt-8 pt-4 border-t border-gray-300 text-xs text-gray-500">
                    {footer}
                </footer>
            )}
        </div>
    )
}