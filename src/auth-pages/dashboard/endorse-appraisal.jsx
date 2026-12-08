import React, { useContext, useState } from 'react'
import { Label } from '../../components/ui/label'
import { Textarea } from '../../components/ui/textarea'
import { Button } from '../../components/ui/button'
import { AppContext } from '../../context/AppContext'
import { toast } from 'sonner'
import { endorseAppraisal } from '../../utils/formbuilder'

const EndorseAppraisal = ({ app }) => {

    const { token, user, refreshRecord } = useContext(AppContext)
    const userdata = JSON.parse(user)
    const [error, setError] = useState()
    const [updating, setUpdating] = useState(false)
    const [remark, setRemark] = useState()
    const [success, setSuccess] = useState()

    const handleSubmit = (e) => {
        e.preventDefault()

        const data = {
            id: app.id, 
            remark
        }

        console.log(data)
        endorseAppraisal(token, data, setSuccess, setError, setUpdating)
    }

    if(success){
        toast.success(`Appraisal endorsed!`, {
            className: "!bg-green-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-green-700",
        });
        setSuccess();
        setRemark('')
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
        <form onSubmit={handleSubmit} className='grid gap-4'>
            <div className="space-y-2 grid w-full">
                <Label htmlFor="email" className="text-sm font-medium">
                    Remark
                </Label>
                <Textarea
                    value={remark ?? ''}
                    onChange={(e) => setRemark(e.target.value)}
                    required
                    className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                />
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
                        Endorsing...
                    </span>
                    ) : (
                    "Endorse"
                    )}
                </Button>
            </div>
        </form>
    )
}

export default EndorseAppraisal