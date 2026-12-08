import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'

const isRequired = (f) => String(f.field_required) === '1'

export function FieldRenderer({ field, value, onChange, disabled }) {
  const required = isRequired(field)
  const id = `field-${field.id}`

  // ── Caption: a section header, no input ──
  if (field.field_type === 'caption') {
    return (
      <div className="col-span-full pt-4 pb-1">
        <h3 className="text-base font-semibold tracking-tight text-foreground border-b pb-1">
          {field.field_text}
        </h3>
        {field.field_note && (
          <p className="text-xs text-muted-foreground mt-1">{field.field_note}</p>
        )}
      </div>
    )
  }

  // ── "none": label-only row (used for section titles like "Learning") ──
  if (field.field_type === 'none') {
    return (
      <div className="col-span-full py-2">
        <p className="text-sm font-medium text-foreground">{field.field_text}</p>
        {field.field_note && (
          <p className="text-xs text-muted-foreground">{field.field_note}</p>
        )}
      </div>
    )
  }

  const label = (
    <Label htmlFor={id} className="text-xs font-extralight">
      {field.field_text}
      {required && <span className="text-red-500 text-xs ml-1">*</span>}
    </Label>
  )

  const note = field.field_note ? (
    <p className="text-[11px] text-muted-foreground leading-snug">{field.field_note}</p>
  ) : null

  const options = field.field_options
    ? field.field_options.split(',').map((o) => o.trim()).filter(Boolean)
    : []

  switch (field.field_type) {
    case 'text':
      return (
        <div className="grid gap-1.5">
          {label}
          <Input
            id={id}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required={required}
            disabled={disabled}
            className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
          />
          {note}
        </div>
      )

    case 'number':
      return (
        <div className="grid gap-1.5">
          {label}
          <Input
            id={id}
            type="number"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required={required}
            disabled={disabled}
            className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
          />
          {note}
        </div>
      )

    case 'date':
      return (
        <div className="grid gap-1.5">
          {label}
          <Input
            id={id}
            type="date"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required={required}
            disabled={disabled}
            className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
          />
          {note}
        </div>
      )

    case 'textarea':
      return (
        <div className="grid gap-1.5">
          {label}
          <Textarea
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required={required}
            disabled={disabled}
            rows={3}
            className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
          />
          {note}
        </div>
      )

    case 'select':
      return (
        <div className="grid gap-1.5">
          {label}
          <Select value={value} onValueChange={onChange} required={required} disabled={disabled}>
            <SelectTrigger
              id={id}
              className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
            >
              <SelectValue placeholder="Select…" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>{field.field_title}</SelectLabel>
                {options.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          {note}
        </div>
      )

    case 'multiselect': {
      const selected = value ? value.split(',').filter(Boolean) : []
      const toggle = (opt) => {
        const next = selected.includes(opt)
          ? selected.filter((s) => s !== opt)
          : [...selected, opt]
        onChange(next.join(','))
      }
      return (
        <div className="grid gap-1.5">
          {label}
          <div className="grid gap-1.5 rounded-2xl border p-3">
            {options.length === 0 && (
              <p className="text-xs text-muted-foreground">No options</p>
            )}
            {options.map((opt) => (
              <label key={opt} className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={selected.includes(opt)}
                  onCheckedChange={() => toggle(opt)}
                  disabled={disabled}
                />
                {opt}
              </label>
            ))}
          </div>
          {note}
        </div>
      )
    }

    case 'checkbox':
      // Single boolean checkbox (field_options unused)
      return (
        <div className="flex items-center gap-2 py-2">
          <Checkbox
            id={id}
            checked={value === '1'}
            onCheckedChange={(checked) => onChange(checked ? '1' : '0')}
            required={required}
            disabled={disabled}
          />
          <Label htmlFor={id} className="text-sm font-extralight">
            {field.field_text}
            {required && <span className="text-red-500 text-xs ml-1">*</span>}
          </Label>
          {note}
        </div>
      )

    case 'radio':
      return (
        <div className="grid gap-1.5">
          {label}
          <RadioGroup value={value} onValueChange={onChange} disabled={disabled}>
            <div className="flex flex-wrap items-center gap-4">
              {options.map((opt) => (
                <div key={opt} className="flex items-center gap-2">
                  <RadioGroupItem value={opt} id={`${id}-${opt}`} />
                  <Label htmlFor={`${id}-${opt}`} className="font-extralight">
                    {opt}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
          {note}
        </div>
      )

    default:
      // Unknown field type → render read-only text so the form doesn't break
      return (
        <div className="grid gap-1.5">
          {label}
          <p className="text-sm text-muted-foreground">{value || '—'}</p>
          {note}
        </div>
      )
  }
}