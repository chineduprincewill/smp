import React, { useContext, useEffect, useState } from 'react'
import { toast } from 'sonner'
import { addField, fetchFormFieldCategories, fetchFormfields, getDependentFieldOptions, updateFormField } from '../../utils/forms'
import { AppContext } from '../../context/AppContext'
import TemplateForm from './template-form'
import TemplateList from './template-list'
import { Button } from '../../components/ui/button'
import { ArrowLeftCircle } from 'lucide-react'

const ConfigureTemplateField = ({ tmp, setView }) => {

    const [fld, setFld] = useState()
    const [isUpdated, setIsUpdated] = useState();

    console.log(fld)


    return (
        <div className='grid gap-4'>
            <div className='w-full'>
                <Button 
                    className="max-w-max px-4 py-2 rounded-full flex items-center gap-1 bg-brand/80 hover:bg-brand shadow-lg text-foreground"
                    onClick={() => setView('list')}
                >
                    <ArrowLeftCircle className='text-foreground' />
                    <span>Back to list</span>
                </Button>
            </div>
            <div className='w-full grid md:grid-cols-2'>
                <div className='col-span-1'>
                    <TemplateForm tmp={tmp} fld={fld} setFld={setFld} isUpdated={isUpdated} setIsUpdated={setIsUpdated} setView={setView} />
                </div>
                <div className='col-span-1'>
                    <TemplateList tmp={tmp} isUpdated={isUpdated} setFld={setFld} />
                </div>
            </div>
        </div>
    )
}

export default ConfigureTemplateField