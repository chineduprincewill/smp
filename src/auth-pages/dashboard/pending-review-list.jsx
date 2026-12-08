import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { Button } from '../../components/ui/button'
import { CircleArrowRight, CircleCheck, CircleQuestionMark, Search } from 'lucide-react'
import { fetchReviewRequests, finalizeAppraisal, higerSupervisorRequired } from '../../utils/formbuilder'
import SkeletonComponent from '../../components/skeleton-component'
import DataTable from '../../components/data-table'
import { format } from 'date-fns'
import { Dialog, DialogContent, DialogTrigger } from '../../components/ui/dialog'
import HigherSupervisorAppraisal from '../appraisal/higer-supervisor-appraisal'
import { toast } from 'sonner'

const PendingReviewList = ({ setView, setSchedule_id, setTemplate, setSub }) => {

    const { token, user, record, refreshRecord } = useContext(AppContext)
    const userdata = JSON.parse(user)
    const [requests, setRequests] = useState([])
    const [error, setError] = useState()
    const [isLoading, setIsLoading] = useState(false)
    const [item_id, setItem_id] = useState()
    const [success, setSuccess] = useState()
    const [finalizing, setFinalizing] = useState(false)

    const goToForm = (sch) => {
        setSchedule_id(sch.schedule_id)
        setTemplate(sch)
        setSub(sch)
        setView('form')
    }

    const columns = [
        {
            accessorKey: 'fullname',
            header: 'Appraisee',
            cell: ({ row }) => {
                const sch = row.original;       
                return (
                    <div className='grid gap-0'>
                        <span className='font-extralight'>
                        { sch?.fullname}
                        </span>
                        <span className='text-xs text-muted-foreground font-extralight'>{sch.email}</span>
                    </div>
                );
            },
            enableSorting: true,
        },
        {
            accessorKey: 'title',
            header: 'Review activity',
            cell: ({ row }) => {
                const sch = row.original;       
                return (
                    <div className='grid gap-0'>
                        <span className='font-extralight'>
                        { sch?.title}
                        </span>
                        <span className='text-xs text-muted-foreground font-extralight'>
                        Ending {format(sch?.deadline, "PPP")}
                        </span>
                    </div>
                    
                );
            },
            enableSorting: true,
        },
        {
            accessorKey: 'appraiser_total',
            header: 'Ratings',
            cell: ({ row }) => {
                const sch = row.original;       
                return (
                    <div className='grid gap-0'>
                        <span className='font-extralight'>
                        { (sch?.appraisee_total)} - Appraisee
                        </span>
                        <span className='font-extralight'>
                        { (sch?.appraiser_total)} - Appraiser
                        </span>
                    {
                        sch.user_accepted === 1 &&
                        <div className='flex items-center gap-1'>
                            <CircleCheck className='w-3 h-3 text-green-600' />
                            <span className='font-extralight text-muted-foreground text-xs'>
                                Acknowledged
                            </span>
                        </div>
                    }
                        
                    </div>
                );
            },
            enableSorting: true,
        },
        {
            id: 'actions',
            cell: ({ row }) => {
                const sch = row.original; 
                //const [isOpen, setIsOpen] = useState(false);
                //const [assignOpen, setAssignOpen] = useState(false);
    
                return (
                <div className="w-full flex justify-end items-center gap-3">
                {
                    sch.status === 0 && sch.user_accepted === 1 && sch.supervisor === userdata.email && 
                    <Button 
                        variant="outline" 
                        className={`flex items-center gap-1 ${finalizing && item_id === sch.id ? 'bg-red-500' : 'bg-red-600 hover:bg-red-800'} rounded-full h-7`}
                        disabled={finalizing}
                        onClick={() => concludeAppraisal(sch.id)}
                    >
                        <span className='text-xs text-white'>
                        {
                            finalizing && item_id === sch.id ? 'Finalizing...' : 'Finalize'
                        }
                        </span>
                        <CircleCheck className={`!w-4 !h-4 text-white ${finalizing && item_id === sch.id && 'animate-spin'}`} />
                    </Button>
                }
                {
                    sch.user_accepted === 1 && 
                    <HigherSupervisorAppraisal req={sch} />
                }
                    <Button 
                        variant="outline"
                        className={`flex items-center gap-1 rounded-full h-7 ${sch.supervisor_submitted ? 'bg-accent/50 hover:bg-accent/80' : 'bg-brand/50 hover:bg-brand/80'}  text-black`}
                        onClick={() => goToForm(sch)}
                    >
                        <span className='text-xs'>{sch.supervisor_submitted ? 'Reviewed' : 'Pending'}</span>
                        <Search />
                    </Button>
                </div>
                );
            },
        },
    ];

    let datafilters = [
        {
            title: "title",
            placeholder: "filter review form..."
        },
        {
            title: "fullname",
            placeholder: "filter appraisee..."
        },
    ];

    const concludeAppraisal = (recordid) => {
        setItem_id(recordid)
        if(window.confirm('Are you sure the appraisal exercise for this staff has been completed?')){
            finalizeAppraisal(token, { id: recordid }, setSuccess, setError, setFinalizing)
        }
    }

    if(success){
        toast.success("Appraisal exercise finalized!", {
            className: "!bg-green-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-green-700",
        });
        setSuccess();
        setItem_id()
        refreshRecord(Date.now());
    }

    if(error){
        toast.error(JSON.stringify(error), {
            className: "!bg-red-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-red-700",
        });
        setError();
    }

    useEffect(() => {
        fetchReviewRequests(token, setRequests, setError, setIsLoading)
    }, [record])

    return (
        <div className='w-full rounded-lg overflow-auto px-2'>
            {
                isLoading || !requests ? <SkeletonComponent /> :
                <DataTable data={requests} columns={columns} filterArrs={datafilters} />
            }  
        </div>
    )
}

export default PendingReviewList