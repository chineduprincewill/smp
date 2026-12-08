import React, { useContext, useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../../components/ui/dialog'
import { Button } from '../../components/ui/button'
import { CircleCheck, CirclePlus, CircleX, Edit, PencilLine } from 'lucide-react'
import NewSchedule from './new-schedule'
import { AppContext } from '../../context/AppContext'
import { listSchedules, publishScheduleUpdate } from '../../utils/schedules'
import SkeletonComponent from '../../components/skeleton-component'
import DataTable from '../../components/data-table'
import { toast } from 'sonner'
import ScheduleSubmissions from './schedule-submissions'

const Schedule = () => {

    const { token, record, refreshRecord } = useContext(AppContext)
    const [schedules, setSchedules] = useState([])
    const [error, setError] = useState()
    const [isLoading, setIsLoading] = useState(false)
    const [publishing, setPublishing] = useState(false)
    const [publish_item, setPublish_item] = useState();
    const [success, setSuccess] = useState()

    const columns = [
        {
            accessorKey: 'title',
            header: 'Schedule',
            cell: ({ row }) => {
                const sch = row.original;       
                return (
                    <div className='grid'>
                        <span className='font-extralight'>
                        { sch?.title}
                        </span>
                    </div>
                    
                );
            },
            enableSorting: true,
        },
        {
            accessorKey: 'templatename',
            header: 'Review template',
            cell: ({ row }) => {
                const sch = row.original;       
                return (
                    <div className='grid'>
                        <span className='font-extralight'>
                        { sch?.templatename}
                        </span>
                    </div>
                    
                );
            },
            enableSorting: true,
        },
        {
            accessorKey: 'deadline',
            header: 'Deadline',
            cell: ({ row }) => {
                const sch = row.original;       
                return (
                    <div className='grid'>
                        <span className='font-extralight'>
                        { sch?.deadline}
                        </span>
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
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button 
                                variant="outline" 
                                className="rounded-full h-7 bg-accent hover:bg-accent/80"
                            >
                                <div className='flex items-center gap-1'>
                                    <span className='text-xs'>Submissions</span>
                                    <PencilLine className='!w-3 !h-3' />
                                </div>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="!w-[100vw] !h-[100vh] overflow-y-auto flex flex-col items-start !max-w-none aurora">
                            <DialogTitle>{sch.title} submissions</DialogTitle>
                            <ScheduleSubmissions sch_id={sch.id} />
                        </DialogContent>
                    </Dialog>
                    <Button 
                        variant="outline"
                        className={`rounded-full h-7 ${sch.status === 1 ? 'bg-brand hover:bg-brand/80' : 'bg-accent hover:bg-accent/80'}`}
                        onClick={() => initiatePublishing(sch.id)}
                    >
                    {
                        sch.status === 1 ?
                        <span className='text-xs text-black'>
                            Unpublish{ publishing && publish_item === sch.id && '...'}
                        </span> :
                        <span className='text-xs text-black'>
                            Publish{ publishing && publish_item === sch.id && '...'}
                        </span>
                    }
                    </Button>
                    <Dialog>
                        <DialogTrigger asChild>
                            <Edit 
                                className="h-4 w-4 cursor-pointer"
                            />
                        </DialogTrigger>
                        <DialogContent>
                            <DialogTitle>Update schedule</DialogTitle>
                            <NewSchedule sch={sch} />
                        </DialogContent>
                    </Dialog>
                </div>
              );
            },
        },
    ];

    let datafilters = [
        {
            title: "title",
            placeholder: "filter schedule..."
        },
    ];

    const initiatePublishing = (id) => {
        setPublish_item(id)
        publishScheduleUpdate(token, { id }, setSuccess, setError, setPublishing)
    }

    if(success){
        toast.success("Schedule published successfully!", {
            className: "!bg-green-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-green-700",
        });
        setSuccess();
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
        listSchedules(token, setSchedules, setError, setIsLoading)
    }, [record])

    //console.log(schedules)

    return (
        <div className='w-full grid gap-4 p-4'>
            <div className='w-full flex p-2 justify-between items-center rounded-lg'>
                <span className='text-xl font-extralight'>Schedule review</span>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button 
                            className="px-4 py-2 rounded-full flex items-center gap-1 bg-accent/80 hover:bg-accent shadow-lg text-foreground"
                        >
                            <CirclePlus className='text-foreground' />
                            <span>Schedule</span>
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogTitle>New schedule</DialogTitle>
                        <NewSchedule />
                    </DialogContent>
                </Dialog>
            </div>

            <div className='w-full rounded-lg overflow-auto'>
                {
                    isLoading || !schedules ? <SkeletonComponent /> :
                    <DataTable data={schedules} columns={columns} filterArrs={datafilters} />
                }  
            </div>
        </div>
    )
}

export default Schedule