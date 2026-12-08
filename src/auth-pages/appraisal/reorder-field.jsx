import React, { useContext, useState } from 'react'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { AppContext } from '../../context/AppContext'
import { reorderTemplateField } from '../../utils/formbuilder'
import { toast } from 'sonner'

const ReorderField = ({ fld, setIsReordered }) => {

    const { token } = useContext(AppContext)
    const [success, setSuccess] = useState()
    const [error, setError] = useState()
    const [field_order, setField_order] = useState(fld && fld?.field_order)
    const [updating, setUpdating] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()

        const data = {
            id: fld.id,
            field_order
        }

        console.log(data)
        reorderTemplateField(token, data, setSuccess, setError, setUpdating)
    }

    if(success){
        toast.success("Field reordered successfully!", {
            className: "!bg-green-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-green-700",
        });
        setSuccess();
        setIsReordered(Date.now());
    }

    if(error){
        toast.error(JSON.stringify(error), {
            className: "!bg-red-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-red-700",
        });
        setError();
    }

    return (
        <form onSubmit={handleSubmit} className='w-full p-4 grid gap-4'>
            <h1 className='font-extralight'>{fld?.field_title}</h1>
            <Input 
                type="text"
                className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                value={field_order}
                onChange={(e) => setField_order(e.target.value)}
                placeholder="Enter new field order"
                required
            />
            <Button
                type="submit"
                disabled={updating}
                className="w-full h-14 bg-gradient-to-br from-accent to-brand hover:from-accent/70 hover:to-brand/70 font-semibold transition disabled:opacity-70 rounded-2xl"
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
        </form>
    )
}

export default ReorderField