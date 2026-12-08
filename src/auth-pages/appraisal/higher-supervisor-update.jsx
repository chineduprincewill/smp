import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { getSupervisors } from '../../utils/users'
import { Label } from '../../components/ui/label'
import ComboboxComponent from '../../components/combobox-component'
import { Button } from '../../components/ui/button'
import { Textarea } from '../../components/ui/textarea'
import { Input } from '../../components/ui/input'
import { sendToHigherSupervisor } from '../../utils/formbuilder'
import { toast } from 'sonner'

const HigherSupervisorUpdate = ({ id }) => {

    const { token, user, refreshRecord } = useContext(AppContext)
    const userdata = JSON.parse(user)
    const [supervisors, setSupervisors] = useState()
    const [supervisor, setSupervisor] = useState(userdata.supervisor ?? '')
    const [error, setError] = useState()
    const [isLoading, setIsLoading] = useState(false)
    const [updating, setUpdating] = useState(false)
    const [remark, setRemark] = useState()
    const [success, setSuccess] = useState()

    const handleSubmit = (e) => {
        e.preventDefault()

        const data = {
            id, remark, supervisor
        }

        console.log(data)
        sendToHigherSupervisor(token, data, setSuccess, setError, setUpdating)
    }

    if(success){
        toast.success(`Report sent to ${supervisor}!`, {
            className: "!bg-green-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-green-700",
        });
        setSuccess();
        setRemark('')
        setSupervisor('')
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
        getSupervisors(token, setSupervisors, setError, setIsLoading)
    }, [])

    return (
        <form onSubmit={handleSubmit} className='grid gap-4'>
            <div className="space-y-2 grid w-full">
                <Label htmlFor="email" className="text-sm font-medium">
                    General performance remark
                </Label>
                <Textarea
                    value={remark ?? ''}
                    onChange={(e) => setRemark(e.target.value)}
                    required
                    className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                />
            </div> 
            <div className="space-y-2 grid w-full">
                <Label htmlFor="email" className="text-sm font-medium">
                    Higher supervisor's email
                </Label>
                <Input 
                    type="text"
                    value={supervisor ?? ''}
                    onChange={(e) => setSupervisor(e.target.value)}
                    required
                    className="h-11 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                />
                <small className='text-muted-foreground'>Please note that the displayed value is a suggestion and can be changed by typing your value of choice and updating.</small>  
            </div>
            <div className="w-full">
                <Button
                    type="submit"
                    disabled={updating}
                    className="w-full h-11 bg-gradient-to-br from-accent to-brand hover:from-brand hover:to-accent font-semibold transition disabled:opacity-70 rounded-2xl"
                >
                    {updating ? (
                    <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Updating...
                    </span>
                    ) : (
                    "Update"
                    )}
                </Button>
            </div>
        </form>
    )
}

export default HigherSupervisorUpdate