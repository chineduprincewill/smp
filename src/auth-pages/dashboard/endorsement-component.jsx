import React, { useState } from 'react'
import PendingReviewList from './pending-review-list'
import FormView from '../appraisal/form-view'
import PendingEndorsementList from './pending-endorsement-list'

const EndorsementComponent = () => {

    const [view, setView] = useState('list')
    const [template, setTemplate] = useState()
    const [schedule_id, setSchedule_id] = useState()
    const [sub, setSub] = useState()

    console.log(sub)

    return (
        <div className='w-full grid gap-4 py-4'>
        {
            view === 'list' ?
            <PendingEndorsementList setView={setView} setSchedule_id={setSchedule_id} setTemplate={setTemplate} setSub={setSub} />
            :
            <FormView setView={setView} schedule_id={schedule_id} template={template} sub={sub} />
        }
        </div>
    )
}

export default EndorsementComponent