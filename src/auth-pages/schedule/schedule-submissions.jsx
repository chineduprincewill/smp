import React, { useState } from 'react'
import FormView from '../appraisal/form-view'
import ScheduleSubmissionsList from './schedule-submissions-list'

const ScheduleSubmissions = ({ sch_id }) => {

    const [view, setView] = useState('list')
    const [template, setTemplate] = useState()
    const [schedule_id, setSchedule_id] = useState()
    const [sub, setSub] = useState()

    console.log(sub)

    return (
        <div className='w-full grid gap-4 py-4'>
        {
            view === 'list' ?
            <ScheduleSubmissionsList setView={setView} setSchedule_id={setSchedule_id} setTemplate={setTemplate} setSub={setSub} schedule_id={sch_id} />
            :
            <FormView setView={setView} schedule_id={schedule_id} template={template} sub={sub} />
        }
        </div>
    )
}

export default ScheduleSubmissions