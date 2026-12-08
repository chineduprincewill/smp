import { useContext, useEffect, useMemo, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { FieldGroupAccordion } from './field-group-accordion'
import { previewTemplate } from '../../utils/formbuilder'
import { AppContext } from '../../context/AppContext'
import { groupFields } from '../../lib/group-fields'
import {
  getFieldOwner,
  normalizeInitialValues,
} from '../../lib/template-adapters'
import SkeletonComponent from '../../components/skeleton-component'
import { CategoryAccordion } from './category-accordion'
import { useLocation } from 'react-router-dom'

const TemplatePreview = ({
  tmpid,
  schedule_id,
  onSubmit,
  submitting = false,
  initialValues = null,
  role,  
  rec,         // 'appraisee' | 'appraiser' | null (no filtering)
}) => {
    const { token, user } = useContext(AppContext)
    const loc = useLocation()
    const userdata = user && JSON.parse(user)
    const [values, setValues] = useState({})
    const [activeCategory, setActiveCategory] = useState('')
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [showErrors, setShowErrors] = useState(false)

    //console.log(role)

    useEffect(() => {
        if (!tmpid) return
        previewTemplate(token, { template_id: tmpid }, setData, setError, setLoading)
    }, [tmpid, token])

    // Seed from a saved record
    useEffect(() => {
        if (!initialValues) return
        setValues(normalizeInitialValues(initialValues, data))
        setShowErrors(false)
        setActiveCategory('')
    }, [initialValues, data])

    // Filter the template fields down to what the current role can fill.
    // Captions and "none" rows are always shown (they're structural).
    const visibleFields = useMemo(() => {
        if (!role) return data
        return data.filter((f) => {
        if (f.field_type === 'caption' || f.field_type === 'none') return true
        return getFieldOwner(f) === role
        })
    }, [data, role])

    //const categories = useMemo(() => groupFields(visibleFields), [visibleFields])
    const categories = useMemo(() => groupFields(data), [data])

    const currentCategory = activeCategory || categories[0]?.category || ''
    const currentIndex = categories.findIndex((c) => c.category === currentCategory)
    const isLastCategory = currentIndex === categories.length - 1
    const isFirstCategory = currentIndex === 0

    const currentGroups = categories[currentIndex]?.groups ?? []

    const requiredFieldIds = useMemo(() => {
        return currentGroups.flatMap((group) =>
        group.fields
            .filter(
            (f) =>
                String(f.field_required) === '1' &&
                f.field_type !== 'caption' &&
                f.field_type !== 'none'
            )
            .map((f) => f.id)
        )
    }, [currentGroups])

    const missingFieldIds = requiredFieldIds.filter((id) => !values[id])
    const canContinue = missingFieldIds.length === 0

    const setField = (fieldId, value) =>
        setValues((prev) => ({ ...prev, [fieldId]: value }))

    const handleSubmit = (e) => {
        e.preventDefault()

        // Guard: only allow submit on the last category
        if (!isLastCategory) return

        // Validate only the visible (current-role) fields
        const allRequiredIds = categories.flatMap((cat) =>
        cat.groups.flatMap((group) =>
            group.fields
            .filter(
                (f) =>
                String(f.field_required) === '1' &&
                f.field_type !== 'caption' &&
                f.field_type !== 'none'
            )
            .map((f) => f.id)
        )
        )
        const allMissing = allRequiredIds.filter((id) => !values[id])

        if (allMissing.length > 0) {
        setShowErrors(true)
        for (let i = 0; i < categories.length; i++) {
            const cat = categories[i]
            const catRequired = cat.groups.flatMap((g) =>
            g.fields
                .filter(
                (f) =>
                    String(f.field_required) === '1' &&
                    f.field_type !== 'caption' &&
                    f.field_type !== 'none'
                )
                .map((f) => f.id)
            )
            if (catRequired.some((id) => !values[id])) {
            setActiveCategory(cat.category)
            break
            }
        }
        return
        }

        // Emit ONLY the current role's fields
        const ownedIds = new Set(
        data
            .filter((f) => f.field_type !== 'caption' && f.field_type !== 'none')
            .filter((f) => !role || getFieldOwner(f) === role)
            .map((f) => String(f.id))
        )

        const scopedValues = {}
        for (const [id, value] of Object.entries(values)) {
            if (ownedIds.has(String(id))) scopedValues[id] = value
        }
        onSubmit?.(scopedValues)   // partial map — only this role's fields
    }

    const handleContinue = () => {
        if (!canContinue) {
        setShowErrors(true)
        return
        }
        setShowErrors(false)
        const next = categories[currentIndex + 1]
        if (next) setActiveCategory(next.category)
    }

    const handleBack = () => {
        setShowErrors(false)
        const prev = categories[currentIndex - 1]
        if (prev) setActiveCategory(prev.category)
    }

    const canUpdate = (s_record) => {
        let cannot = 0;

        if(s_record && s_record.status !== 0) {
            cannot += 1;
        }

        if(s_record && s_record.user_id === userdata.id && s_record.supervisor !== userdata.email && s_record.appraiser_total !== null && s_record.appraiser_total !== 0){
            cannot += 1;
        }

        return cannot > 0 ? false : true
        //return cannot
    }

    if (loading) return <SkeletonComponent />

    if (categories.length === 0) {
        return (
        <p className="text-sm text-muted-foreground py-8 text-center">
            No fields configured for this template.
        </p>
        )
    }

    //console.log(rec && rec)
    //console.log(userdata)
    console.log(canUpdate())

    return (
        <form onSubmit={handleSubmit} className="w-full grid gap-4">
        <Tabs value={currentCategory}>
            <TabsList className="w-full flex !justify-start flex-wrap h-14 gap-1 bg-muted/50 p-1 rounded-2xl">
            {categories.map((cat) => (
                <TabsTrigger
                key={cat.category}
                value={cat.category}
                className="rounded-xl text-xs data-[state=active]:bg-accent data-[state=active]:shadow-sm"
                >
                {cat.category}
                </TabsTrigger>
            ))}
            </TabsList>
            <div className="w-full bg-gray-200 rounded-full h-1">
            <div
                className="bg-accent h-1 rounded-full"
                style={{ width: `${((currentIndex + 1) / categories.length) * 100}%` }}
            />
            </div>
            {categories.map((cat) => (
            <TabsContent key={cat.category} value={cat.category} className="mt-4">
                <div className="grid gap-3">
                {cat.captions.map((caption) => (
                    <div key={caption.id} className="py-2">
                    <h3 className="text-base text-gray-700 dark:text-brand tracking-tight border-b px-4 py-1 bg-brand/10 rounded-2xl">
                        {caption.field_text}
                    </h3>
                    {caption.field_note && (
                        <p className="text-xs text-muted-foreground mt-1">
                        {caption.field_note}
                        </p>
                    )}
                    </div>
                ))}

                {cat.groups.length > 0 && (
                    <CategoryAccordion
                        groups={cat.groups}
                        values={values}
                        onChange={setField}
                        disabled={submitting}
                        role={role}
                    />
                )}
                </div>
            </TabsContent>
            ))}
        </Tabs>

        {showErrors && !canContinue && (
            <p className="text-sm text-red-600">
            Please fill in {missingFieldIds.length} required field
            {missingFieldIds.length > 1 ? 's' : ''} before continuing.
            </p>
        )}

            <div className="flex items-center justify-between pt-2 gap-2">
                <span className="text-xs text-muted-foreground">
                    Step {currentIndex + 1} of {categories.length}
                </span>

                <div className="flex items-center gap-2">
                    {!isFirstCategory && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleBack}
                        disabled={submitting}
                        className="rounded-2xl font-semibold"
                    >
                        Back
                    </Button>
                    )}

                    {/* Continue — hidden (not swapped) on last step */}
                    <Button
                    type="button"
                    onClick={handleContinue}
                    disabled={submitting || !canContinue || isLastCategory}
                    className={
                        `rounded-2xl bg-gradient-to-br from-accent to-brand hover:from-accent/70 hover:to-brand/70 font-semibold ${isLastCategory && 'hidden'}`
                        }
                    >
                    Continue
                    </Button>

                    {/* Submit — hidden before last step */}
                {
                    rec && (rec.user_id === userdata.id || rec.supervisor === userdata.email) ?
                        (
                            canUpdate(rec) &&
                            <Button
                                type="submit"
                                disabled={submitting || !isLastCategory}
                                className={
                                    `rounded-2xl bg-gradient-to-br from-accent to-brand hover:from-accent/70 hover:to-brand/70 font-semibold
                                    ${!isLastCategory && 'hidden'}`
                                }
                            >
                                Existing {submitting ? 'Submitting…' : 'Submit'}
                            </Button>
                        ) 
                        :
                        (
                            loc.pathname !== 'appraisal' && userdata.role !== 'admin' &&
                            <Button
                            type="submit"
                            disabled={submitting || !isLastCategory}
                            className={
                                `rounded-2xl bg-gradient-to-br from-accent to-brand hover:from-accent/70 hover:to-brand/70 font-semibold
                                ${!isLastCategory && 'hidden'}`
                            }
                            >
                            New {submitting ? 'Submitting…' : 'Submit'}
                            </Button>
                        )
                }
                </div>
            </div>
        </form>
  )
}

export default TemplatePreview