import React, { useContext, useState } from 'react'
import { Button } from '../../components/ui/button'
import { AppContext } from '../../context/AppContext'
import { confirmAppraisalAcknowledgement } from '../../utils/formbuilder'
import { toast } from 'sonner'

const AppraisalAcknowledgement = ({ sid }) => {

    const { token, refreshRecord } = useContext(AppContext)
    const [success, setSuccess] = useState()
    const [error, setError] = useState()
    const [isSubmitting, setIsSubmitting] = useState(false)

    const acknowledge = () => {
        const data = {
            id: sid
        }

        console.log(data)
        confirmAppraisalAcknowledgement(token, data, setSuccess, setError, setIsSubmitting)
    }

    if(success){
        toast.success("Appraisal successfully acknowledged!", {
            className: "!bg-green-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-green-700",
        });
        setSuccess();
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
        <div className='grid gap-4'>
            <h1 className='text-2xl font-extralight'>Are you confirming the acknowledgement of your supervisor's/appraisee's appraisal?</h1>
            <Button 
                variant="outline"
                disabled={isSubmitting}
                className="bg-gradient-to-br from-accent to-brand hover:from-brand hover:to-accent"
                onClick={() => acknowledge()}
            >
                {isSubmitting ? (
                <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Acknowledging...
                </span>
                ) : (
                "Acknowledge"
                )}
            </Button>
        </div>
    )
}

export default AppraisalAcknowledgement