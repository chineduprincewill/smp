import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/button';
import { AppContext } from '../../context/AppContext';
import ProfileUpdateAlert from '../../components/profile-update-alert';
import { fetchDashboardStatistics } from '../../utils/dashboard';
import { CirclePlus, TextSearch } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import ReviewComponent from './review-component';
import EndorsementComponent from './endorsement-component';

const Dashboard = () => {

    const { token, user, record } = useContext(AppContext);
    const navigate = useNavigate();
    const userdata = JSON.parse(user)

    const [statistics, setStatistics] = useState()
    const [error, setError] = useState()
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        fetchDashboardStatistics(token, setStatistics, setError, setIsLoading)
    }, [])

    return (
        <div className='w-full grid gap-4 p-4'>
            <div className='w-full flex p-2 justify-between items-center rounded-lg'>
                <span className='text-xl font-extralight'>Dashboard</span>
            </div>

        {
            !userdata.role ? 
            <ProfileUpdateAlert /> :
            <div className='w-full grid gap-4'>
                <div className='grid md:flex md:flex-wrap md:items-center gap-4'>
                    {
                        statistics && statistics.schedules > 0 &&
                        <div className='w-full md:w-[48%] p-2 bg-accent/10 border border-accent/30 rounded-2xl'>
                            <div className='w-full grid gap-2 rounded-2xl p-4 bg-brand/30 hover:bg-brand/40'>
                                <span className="text-xl">There is an ongoing performance appraisal you need to undertake</span>
                                <Button 
                                    variant="outline" 
                                    className="rounded-full max-w-max h-10"
                                    onClick={() => navigate('/appraisal')}
                                >
                                    <div className='flex items-center gap-1'>
                                        <span>Click here to Participate</span>
                                        <CirclePlus />
                                    </div>
                                </Button>
                            </div>
                        </div>
                    }
                    {
                        statistics && statistics.review_requests > 0 &&
                        <div className='w-full md:w-[48%] p-2 bg-accent/10 border border-accent/30 rounded-2xl'>
                            <div className='w-full grid gap-2 rounded-2xl p-4 bg-brand/30 hover:bg-brand/40'>
                                <div className='flex items-center gap-6 justify-between'>
                                    <span className="text-xl">You have some pending requests you need to attend to</span>
                                    <span className='rounded-lg p-2 text-3xl bg-background'>{statistics.review_requests}</span>
                                </div>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button 
                                            variant="outline" 
                                            className="rounded-full max-w-max h-10"
                                        >
                                            <div className='flex items-center gap-1'>
                                                <span>Click here to Review</span>
                                                <TextSearch />
                                            </div>
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="!w-[100vw] !h-[100vh] overflow-y-auto flex flex-col items-start !max-w-none aurora">
                                        <DialogTitle>Review requests</DialogTitle>
                                        <ReviewComponent />
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </div>
                    }
                    {
                        statistics && statistics.endorsement_requests > 0 &&
                        <div className='w-full md:w-[48%] p-2 bg-accent/10 border border-accent/30 rounded-2xl'>
                            <div className='w-full grid gap-2 rounded-2xl p-4 bg-brand/30 hover:bg-brand/40'>
                                <div className='flex items-center gap-6 justify-between'>
                                    <span className="text-xl">You have some pending requests you need to endorse</span>
                                    <span className='rounded-lg p-2 text-3xl bg-background'>{statistics.endorsement_requests}</span>
                                </div>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button 
                                            variant="outline" 
                                            className="rounded-full max-w-max h-10"
                                        >
                                            <div className='flex items-center gap-1'>
                                                <span>Click here to Endorse</span>
                                                <TextSearch />
                                            </div>
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="!w-[100vw] !h-[100vh] overflow-y-auto flex flex-col items-start !max-w-none aurora">
                                        <DialogTitle>Endorsement requests</DialogTitle>
                                        <EndorsementComponent />
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </div>
                    }
                    {
                        statistics && statistics.acknowledgement_requests > 0 &&
                        <div className='w-full md:w-[48%] p-2 bg-accent/10 border border-accent/30 rounded-2xl'>
                            <div className='w-full grid gap-2 rounded-2xl p-4 bg-brand/30 hover:bg-brand/40'>
                                <div className='flex items-center gap-6 justify-between'>
                                    <span className="text-xl">You have some pending review requests to acknowledge</span>
                                    <span className='rounded-lg p-2 text-3xl bg-background'>{statistics.acknowledgement_requests}</span>
                                </div>
                                <Button 
                                    variant="outline" 
                                    className="rounded-full max-w-max h-10"
                                    onClick={() => navigate('/appraisal')}
                                >
                                    <div className='flex items-center gap-1'>
                                        <span>Click here to Acknowledge</span>
                                        <TextSearch />
                                    </div>
                                </Button>
                            </div>
                        </div>
                    }
                </div>
            </div>
        }
        </div>
    );
}

export default Dashboard