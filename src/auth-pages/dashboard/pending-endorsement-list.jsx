import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { Button } from '../../components/ui/button'
import { CircleArrowRight, CircleCheck, CircleQuestionMark, Search } from 'lucide-react'
import { fetchEndorsementRequests } from '../../utils/formbuilder'
import SkeletonComponent from '../../components/skeleton-component'
import DataTable from '../../components/data-table'
import { format } from 'date-fns'
import { Dialog, DialogContent, DialogTrigger } from '../../components/ui/dialog'
import HigherSupervisorAppraisal from '../appraisal/higer-supervisor-appraisal'

const PendingEndorsementList = ({ setView, setSchedule_id, setTemplate, setSub }) => {

    const { token, record } = useContext(AppContext)
    const [requests, setRequests] = useState([])
    const [error, setError] = useState()
    const [isLoading, setIsLoading] = useState(false)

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
            accessorKey: 'supervisorname',
            header: 'Appraiser',
            cell: ({ row }) => {
                const sch = row.original;       
                return (
                    <div className='grid gap-0'>
                        <span className='font-extralight'>
                        { sch?.supervisorname}
                        </span>
                        <span className='text-xs text-muted-foreground font-extralight'>{sch.supervisor}</span>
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
                    sch.user_accepted === 1 && <HigherSupervisorAppraisal req={sch} />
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

    useEffect(() => {
        fetchEndorsementRequests(token, setRequests, setError, setIsLoading)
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

export default PendingEndorsementList