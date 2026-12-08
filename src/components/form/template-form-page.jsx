import { useContext, useEffect, useMemo, useState } from 'react'
import { arrayToValuesMap, valuesMapToArray } from '@/lib/template-adapters'
import { AppContext } from '@/context/AppContext'
import SkeletonComponent from '@/components/skeleton-component'
import TemplatePreview from '../../auth-pages/appraisal/template-preview'
import { getAppraisal, getTemplateForm, submitRecord } from '../../utils/formbuilder'

export function TemplateFormPage({
    schedule_id,
    templateId,
    recordId,              // = schedule_id
    role,                  // 'appraisee' | 'appraiser'
    fetchRecord,
    //fetchFields,
    //submitRecord,
    onSuccess,
    title,
    readOnly = false,
}) {
  const { token, user } = useContext(AppContext)

  const [record, setRecord] = useState(null)
  const [fields, setFields] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const userdata = user && JSON.parse(user)

  useEffect(() => {
    let cancelled = false
        async function load() {
        setLoading(true)
        setError(null)
        try {
            const [flds] = await Promise.all([
            //recordId ? getAppraisal(recordId, token) : Promise.resolve(null),
            //fetchFields(templateId, token),
                getTemplateForm(token, templateId)
            ])
            if (cancelled) return
            fetchRecord && setRecord(fetchRecord)
            setFields(flds)
        } catch (e) {
            if (!cancelled) setError(e)
        } finally {
            if (!cancelled) setLoading(false)
        }
        }
        load()
        return () => { cancelled = true }
  }, [templateId, token, fetchRecord])

  const initialValues = useMemo(() => {
        if (!record?.formdata) return null
        return arrayToValuesMap(JSON.parse(record.formdata), fields)
  }, [record?.formdata, fields])

  const handleSubmit = async (valuesMap) => {
    console.log(valuesMap)
    console.log(fields)
    console.log(record.id)
    setSubmitting(true)
    try {
      const answers = valuesMapToArray(valuesMap, fields)
      console.log(answers)
      await submitRecord(token, {
        recordId: record && record.id,
        template_id: templateId,
        answers,
        role: record && record.supervisor === userdata.email ? 'appraiser' : 'appraisee',
        supervisor: userdata?.supervisor ?? null,   // ← pass through
        schedule_id,          // ← alias for clarity
      })
      onSuccess?.()
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <SkeletonComponent />
  //if (error) return <p className="text-sm text-red-600">Failed to load form.</p>
  console.log(role)
  
  return (
    <div className="grid gap-4">
      {title && <h1 className="text-xl font-extralight">{title}</h1>}
      <TemplatePreview
        tmpid={templateId}
        schedule_id={schedule_id}
        role={role}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        submitting={submitting}
        rec={fetchRecord}
      />
    </div>
  )
}

export default TemplateFormPage