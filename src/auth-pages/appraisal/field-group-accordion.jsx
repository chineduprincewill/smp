import {
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from '@/components/ui/accordion'
  import { Badge } from '@/components/ui/badge'
  import { FieldRenderer } from './field-renderer'
import { getFieldOwner } from '../../lib/template-adapters'
  
  export function FieldGroupAccordion({ group, values, onChange, disabled, role }) {
    const inputCount = group.fields.filter(
      (f) => f.field_type !== 'caption' && f.field_type !== 'none'
    ).length
    const filledCount = group.fields.filter(
      (f) => f.field_type !== 'caption' && f.field_type !== 'none' && values[f.id]
    ).length
  
    return (
      <AccordionItem
        value={group.key}
        className="rounded-2xl border bg-card"
      >
        <AccordionTrigger className="px-4 hover:no-underline">
          <div className="flex items-center gap-3 text-left">
            <span className="text-sm font-semibold">{group.field_title}</span>
            {inputCount > 0 && (
              <Badge variant="secondary" className="text-[10px] font-normal">
                {filledCount}/{inputCount} filled
              </Badge>
            )}
          </div>
        </AccordionTrigger>
        <AccordionContent className="px-4 pb-4">
          <div className="grid gap-4">
            {group.fields.map((field) => {

              const owner = getFieldOwner(field)
              // If the field belongs to a specific role and it isn't the current
              // role, show it but make it read-only. Captions/"none" rows are
              // structural and always enabled-as-display.
              const notMine =
                role && owner && owner !== role

                return (
                  <FieldRenderer
                    key={field.id}
                    field={field}
                    value={values[field.id] ?? ''}
                    onChange={(v) => onChange(field.id, v)}
                    disabled={disabled || notMine}   // ← per-field disabled
                  />
                )
          })}
          </div>
        </AccordionContent>
      </AccordionItem>
    )
  }