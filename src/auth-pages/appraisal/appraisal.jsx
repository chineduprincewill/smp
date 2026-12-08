import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { listActiveAppraisals } from '../../utils/formbuilder'
import ListView from './list-view'
import FormView from './form-view'

const Appraisal = () => {

    const [view, setView] = useState('list')
    const [template, setTemplate] = useState()
    const [schedule_id, setSchedule_id] = useState()

    return (
        <div className='w-full grid gap-4 p-4'>
            <div className='w-full hidden p-2 justify-between items-center rounded-lg'>
                <span className='text-xl font-extralight'>Ongoing reviews</span>
            </div>
        {
            view === 'list' ?
            <ListView setView={setView} setSchedule_id={setSchedule_id} setTemplate={setTemplate} />
            :
            <FormView setView={setView} schedule_id={schedule_id} template={template} />
        }
        </div>
    )
}

export default Appraisal