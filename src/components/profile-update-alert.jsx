import React from 'react'
import { Button } from './ui/button'
import { useNavigate } from 'react-router-dom'

const ProfileUpdateAlert = () => {

    const navigate = useNavigate()
    
    return (
        <div className='w-full rounded-2xl p-8 bg-gradient-to-br from-accent to-brand grid gap-4'>
            <span className='text-5xl font-bold text-gray-900'>Incomplete profile</span>
            <span className='text-2xl font-bold text-gray-900'>Please, you must complete your profile update to enable you access other available features and resources on this portal.</span>
            <Button 
                variant="outline"
                className="max-w-max p-6 rounded-full bg-background hover:bg-background/70 text-lg"
                onClick={() => navigate('/profile-settings')}
            >
                Click to update profile
            </Button>
        </div>
    )
}

export default ProfileUpdateAlert