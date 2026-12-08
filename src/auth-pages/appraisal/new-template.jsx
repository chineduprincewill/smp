import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext';
import { toast } from 'sonner';
import { Input } from '../../components/ui/input';
import { Switch } from '../../components/ui/switch';
import { Button } from '../../components/ui/button';
import { updateTemplate } from '../../utils/formbuilder';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '../../components/ui/select';

const NewTemplate = ({ tmp }) => {

    const { token, record, refreshRecord } = useContext(AppContext);
    const [title, setTitle] = useState(tmp && tmp?.title);
    //const [is_appraisal, setIs_appraisal] = useState(tmp && tmp?.is_appraisal);
    const [success, setSuccess] = useState();
    const [error, setError] = useState();
    const [submitting, setSubmitting] = useState(false);
    const [tmpstat, setTmpstat] = useState(tmp && tmp?.status)
    const [appraisalstat, setAppraisalstat] = useState(tmp && tmp?.is_appraisal)
    const [highersupervisorstat, setHighersupervisorstat] = useState(tmp ? tmp?.higher_supervisor_required : 0)
    const [result_format, setResult_format] = useState(tmp && tmp?.result_format)
    
    const toggleRequired = () => {
        tmp && tmpstat === 1 ? setTmpstat(0) : setTmpstat(1)
    }

    const toggleAppraisal = () => {
        appraisalstat === 1 ? setAppraisalstat(0) : setAppraisalstat(1)
    }

    const toggleHigerSupervisorRequired = () => {
        highersupervisorstat === 1 ? setHighersupervisorstat(0) : setHighersupervisorstat(1)
    }
    
    const handleSubmit = (e) => {
        e.preventDefault();
        let data = tmp ? {
            id: tmp?.id,
            title,
            result_format,
            appraisalstat,
            higher_supervisor_required: highersupervisorstat,
            status: tmpstat
        } : {
            title,
            result_format,
            appraisalstat,
            higher_supervisor_required: highersupervisorstat,
        };
        console.log(data);
        updateTemplate(token, data, setSuccess, setError, setSubmitting)
    }

    if(success){
        toast.success("Template updated successfully!", {
            className: "!bg-green-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-green-700",
        });
        setSuccess();
        setTitle('')
        refreshRecord(Date.now());
    }

    if(error){
        toast.error(JSON.stringify(error), {
            className: "!bg-red-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-red-700",
        });
        setError();
    }

    return (
        <form onSubmit={handleSubmit} className='w-full grid gap-4'>
            <Input 
                type="text"
                className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter template title"
                required
            />

            <Select
                value={result_format ?? ""}
                onValueChange={setResult_format}
            >
                <SelectTrigger 
                    className="bg-input h-14 border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl">
                    <SelectValue placeholder="Select a Result format *" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Result format</SelectLabel>
                        <SelectItem value="percentage">percentage</SelectItem>
                        <SelectItem value="unit score">unit score</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>

            <div className="flex items-center space-x-2">
                <Switch
                    id="appraisal"
                    checked={appraisalstat === 1}
                    onCheckedChange={toggleAppraisal}
                    className="data-[state=checked]:bg-accent"
                />
                <span>{appraisalstat === 1 ? 'Appraisal template' : 'Not appraisal template'}</span>
            </div>

            <div className="flex items-center space-x-2">
                <Switch
                    id="appraisal"
                    checked={highersupervisorstat === 1}
                    onCheckedChange={toggleHigerSupervisorRequired}
                    className="data-[state=checked]:bg-accent"
                />
                <span>{highersupervisorstat === 1 ? 'Higher supervisor required' : 'Higher supervisor NOT required'}</span>
            </div>

        {
            tmp && 
            <div className="flex items-center space-x-2">
                <Switch
                    id="status"
                    checked={tmpstat === 1}
                    onCheckedChange={toggleRequired}
                    className="data-[state=checked]:bg-accent"
                />
                <span>{tmpstat === 1 ? 'Activated' : 'Deactivated'}</span>
            </div>
        }
            <Button
                type="submit"
                disabled={submitting}
                className="w-full h-14 bg-gradient-to-br from-accent to-brand hover:from-accent/70 hover:to-brand/70 font-semibold transition disabled:opacity-70 rounded-2xl"
            >
                {submitting ? (
                <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Submitting...
                </span>
                ) : (
                "Submit"
                )}
            </Button>
        </form>
    )
}

export default NewTemplate