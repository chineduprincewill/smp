import { useState } from 'react'
import { Accordion } from '../../components/ui/accordion'
import { FieldGroupAccordion } from './field-group-accordion'

/**
 * Wraps a category's field groups in a shared Accordion that:
 *  - starts with the FIRST group expanded
 *  - keeps only one group open at a time (type="single" collapsible)
 *  - re-initializes when the category remounts (tab switch)
 */
export function CategoryAccordion({ groups, values, onChange, disabled, role }) {
  // Default open group = first group's key
  const [openGroup, setOpenGroup] = useState(groups[0]?.key ?? '')

  return (
    <Accordion
      type="single"
      collapsible
      value={openGroup}
      onValueChange={setOpenGroup}
      className="w-full grid gap-3"
    >
      {groups.map((group) => (
        <FieldGroupAccordion
          key={group.key}
          group={group}
          values={values}
          onChange={onChange}
          disabled={disabled}
          role={role}
        />
      ))}
    </Accordion>
  )
}