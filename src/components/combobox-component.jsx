import { Check, ChevronsUpDown, Plus, Trash2 } from "lucide-react"
//import { cn } from "@/lib/utils"
import { Button } from "./ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog"
import NewActivityType from "../auth-pages/activities/new-activity-type"


const ComboboxComponent = ({ comboOptions, value, setValue, placeholder, resource, size }) => {
    const [open, setOpen] = useState(false)
    //const [value, setValue] = useState("")
  
    return (
      comboOptions &&
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={`flex items-center justify-between ${!size && 'h-14'} bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl`}
          >
            {value
              ? comboOptions.find((cmb) => cmb.title === value)?.title
              : placeholder}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[320px] p-0">
          <Command 
              className="w-full"
              onKeyDown={(e) => {
                if (e.key === 'Enter') e.preventDefault()
              }}
          >
            <CommandInput placeholder="Search..." />
            <CommandEmpty className="flex items-center justify-between p-4">
                <span>No record found.</span>
            </CommandEmpty>
            <CommandList>
              <CommandGroup>
                {comboOptions && comboOptions.map((cmb) => (
                  <CommandItem
                    key={cmb.title}
                    value={cmb.title}
                    onMouseDown={(e) => e.preventDefault()}
                    onSelect={(currentValue) => {
                      setValue(currentValue === value ? "" : currentValue)
                      setOpen(false)
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === cmb.title ? "opacity-100" : "opacity-0"
                      )}
                    />
                    <div className="w-full">
                      <span className="font-extralight">{cmb.title.replaceAll('_', ' ')}</span>
                    </div>
                    
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    )
  }

export default ComboboxComponent