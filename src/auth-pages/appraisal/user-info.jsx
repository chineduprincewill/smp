import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { getUserinfo, getUserinfoByEmail } from '../../utils/users'
import SkeletonComponent from '../../components/skeleton-component'
import { timeSinceLabel } from '../../utils/functions'
import { format } from 'date-fns'

const UserInfo = ({ user_id }) => {

    const { token } = useContext(AppContext)
    const [userinfo, setUserinfo] = useState()
    const [error, setError] = useState()
    const [isLoading, setIsLoading] = useState(false)
    const [appraiser, setAppraiser] = useState()
    const [fetching, setFetching] = useState()

    useEffect(() => {
        getUserinfo(token, { user_id }, setUserinfo, setError, setIsLoading)
    }, [])

    useEffect(() => {
        userinfo && getUserinfoByEmail(token, { email: userinfo.supervisor }, setAppraiser, setError, setFetching)
    }, [userinfo])

    console.log(appraiser)

    return (
        <div className='grid mb-6'>
        {
            isLoading ?
            <SkeletonComponent /> :
            userinfo && 
            <div className='grid gap-2'>
                <div className='grid grid-cols-4'>
                    <div className='col-span-1'>
                        <span>Appraisee</span>
                    </div>
                    <div className='col-span-3'>
                    {userinfo.fullname} - {userinfo.job_title}
                    </div>
                </div>
                <div className='grid grid-cols-4'>
                    <div className='col-span-1'>
                        <span>Progression</span>
                    </div>
                    <div className='col-span-3'>
                    Joined on {format(userinfo.date_joined_org, 'PPP')} - {timeSinceLabel(userinfo.date_joined_org)}
                    </div>
                </div>
                <div className='grid grid-cols-4'>
                    <div className='col-span-1'>
                        <span>Appraiser</span>
                    </div>
                    <div className='col-span-3'>
                    {appraiser ? appraiser.fullname+' - '+appraiser.job_title : userinfo.supervisor}
                    </div>
                </div>
            </div>
        }
        </div>
    )
}

export default UserInfo