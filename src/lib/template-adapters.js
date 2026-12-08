/**
 * Adapters between the API shape and the form's internal shape.
 *
 * Ownership rule (derived from field_text — no schema change needed):
 *   - field_text starting with "appraiser " → appraiser's field
 *   - everything else → appraisee's field
 */

export function getFieldOwner(field) {
    const text = String(field?.field_text ?? '').toLowerCase().trim()
    return text.startsWith('appraiser ') ? 'appraiser' : 'appraisee'
  }
  
  function buildTypeLookup(templateFields = []) {
    return Object.fromEntries(
      templateFields
        .filter((f) => f && f.id != null)
        .map((f) => [String(f.id), f.field_type])
    )
  }
  
  export function arrayToValuesMap(entries, templateFields = []) {
    if (!Array.isArray(entries)) return {}
  
    const typeById = buildTypeLookup(templateFields)
  
    return Object.fromEntries(
      entries
        .filter((e) => e && e.id != null)
        .map((e) => {
          let v = e.field_value == null ? '' : String(e.field_value)
          if (typeById[String(e.id)] === 'date' && v.length > 10) {
            v = v.slice(0, 10)
          }
          return [String(e.id), v]
        })
    )
  }
  
  /**
   * Convert the form's emitted map → API array shape.
   *
   * IMPORTANT: only keys present in `valuesMap` are emitted.
   * The form emits a partial map scoped to the current role, so the
   * backend can safely upsert without overwriting the other party's entries.
   */
  export function valuesMapToArray(valuesMap, templateFields = []) {
    return templateFields
      .filter(
        (f) =>
          f &&
          f.id != null &&
          f.field_type !== 'caption' &&
          f.field_type !== 'none' &&
          Object.prototype.hasOwnProperty.call(valuesMap, f.id)
      )
      .map((f) => ({
        id: f.id,
        category: f.category,
        form_title: f.field_title,
        form_text: f.field_text,
        field_value: valuesMap[f.id] ?? '',
      }))
  }
  
  export function normalizeInitialValues(input, templateFields = []) {
    if (!input) return {}
    if (Array.isArray(input)) return arrayToValuesMap(input, templateFields)
    return Object.fromEntries(
      Object.entries(input)
        .filter(([, v]) => v != null)
        .map(([k, v]) => [String(k), String(v)])
    )
  }