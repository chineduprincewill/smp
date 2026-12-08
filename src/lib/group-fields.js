export function groupFields(rows, { includeDisabled = false } = {}) {
    const visible = includeDisabled ? rows : rows.filter((r) => r.status === 1)
  
    const isCaption = (f) => f.field_type === 'caption'
  
    // 1. Split captions from the rest, grouped by category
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
      // Sort captions by field_order, then id
      const captions = [...bucket.captions].sort((a, b) => {
        if (a.field_order !== b.field_order) return a.field_order - b.field_order
        return a.id - b.id
      })
  
      // Build field_title groups (captions already excluded)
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
  
      // Sort groups by their first field's order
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
  
    // Sort categories by first caption or first group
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