import React, { useContext, useEffect, useState } from 'react'
import { Input } from '../../components/ui/input'
import { Button } from '../../components/ui/button'
import { AppContext } from '../../context/AppContext'
import { fetchTemplates } from '../../utils/formbuilder'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '../../components/ui/select'
import { Label } from '../../components/ui/label'
import { scheduleReview } from '../../utils/schedules'
import { toast } from 'sonner'

const NewSchedule = ({ sch }) => {

    console.log(sch)

    const { token, refreshRecord } = useContext(AppContext)
    const [title, setTitle] = useState(sch && sch.title)
    const [template, setTemplate] = useState(sch && sch.templatename)
    const [templates, setTemplates] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [schedulling, setSchedulling] = useState(false)
    const [deadline, setDeadline] = useState(sch && sch.deadline)
    const [error, setError] = useState()
    const [success, setSuccess] = useState()

    const handleSchedule = (e) => {
        e.preventDefault()

        const data = {
            title, template, deadline
        }

        if(sch){
            data.id = sch.id
        }

        //console.log(data)
        scheduleReview(token, data, setSuccess, setError, setSchedulling)
    }

    if(success){
        toast.success("Schedule created successfully!", {
            className: "!bg-green-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-green-700",
        });
        setSuccess();
        setTitle('')
        setTemplate('')
        setDeadline('')
        refreshRecord(Date.now());
    }

    if(error){
        toast.error(JSON.stringify(error), {
            className: "!bg-red-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-red-700",
        });
        setError();
    }

    useEffect(() => {
        fetchTemplates(token, setTemplates, setError, setIsLoading)
    }, [])


    return (
        <form onSubmit={handleSchedule} className='w-full grid gap-4'>
            <div className="space-y-2 w-full">
                <Label htmlFor="title" className="text-sm font-medium">
                    Schedule title
                </Label>
                <Input 
                    type="text"
                    className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter schedule title"
                    required
                />
            </div>
            <div className="space-y-2 w-full">
                <Label htmlFor="title" className="text-sm font-medium">
                    Review template
                </Label>
                <Select
                    value={template} // Reflects the current state
                    onValueChange={setTemplate} // Updates the state on selection
                    required
                >
                    <SelectTrigger 
                        className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                    >
                        <SelectValue placeholder={isLoading ? "fetching templates..." : "Select template"} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>Select template</SelectLabel>
                            {
                                templates && templates.map( tmp => (
                                    <SelectItem key={tmp.id} value={tmp.title}>{tmp.title}</SelectItem>
                                ))
                            }
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2 w-full">
                <Label htmlFor="title" className="text-sm font-medium">
                    Schedule deadline
                </Label>
                <Input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    required
                    className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                /> 
            </div>

            <Button
                type="submit"
                disabled={schedulling}
                className="w-full h-14 bg-gradient-to-br from-accent to-brand hover:from-accent/70 hover:to-brand/70 font-semibold transition disabled:opacity-70 rounded-2xl"
            >
                {schedulling ? (
                <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Schedulling...
                </span>
                ) : (
                "Schedule"
                )}
            </Button>
        </form>
    )
}

export default NewSchedule