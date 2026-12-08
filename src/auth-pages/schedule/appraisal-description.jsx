import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { getAppraisalDescription } from '../../utils/formbuilder'
import { bgColor } from '../../utils/functions'

const AppraisalDescription = ({ id }) => {

    const { token } = useContext(AppContext)
    const [description, setDescription] = useState()
    const [fetching, setFetching] = useState(false)
    const [error, setError] = useState()

    useEffect(() => {
        id && getAppraisalDescription(token, { id }, setDescription, setError, setFetching)
    }, [])

    return (
        <div>
        {
            fetching ? <span className='italic font-extralight'>loading...</span> :
            <span className={`pl-1 pr-3 py-0.5 rounded-r-full ${bgColor(description)}`}>{description}</span>
        }
        </div>
    )
}

export default AppraisalDescription