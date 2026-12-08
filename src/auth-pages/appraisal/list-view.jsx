import React, { useContext, useEffect, useState } from 'react'
import { listActiveAppraisals } from '../../utils/formbuilder'
import { AppContext } from '../../context/AppContext'
import { CircleArrowRight } from 'lucide-react'
import SkeletonComponent from '../../components/skeleton-component'
import DataTable from '../../components/data-table'
import { Button } from '../../components/ui/button'
import { format } from 'date-fns'

const ListView = ({ setView, setSchedule_id, setTemplate }) => {

    const { token, record } = useContext(AppContext)
    const [appraisals, setAppraisals] = useState([])
    const [error, setError] = useState()
    const [isLoading, setIsLoading] = useState(false)

    const goToForm = (tmp) => {
        setSchedule_id(tmp.id)
        setTemplate(tmp)
        setView('form')
    }

    const columns = [
        {
            accessorKey: 'title',
            header: 'Review activity',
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
            accessorKey: 'deadline',
            header: 'Deadline',
            cell: ({ row }) => {
                const sch = row.original;       
                return (
                    <div className='grid'>
                        <span className='font-extralight'>
                        {format(sch?.deadline, "PPP")}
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
                    <Button 
                        variant="outline"
                        className={`flex items-center gap-1 rounded-full h-7 bg-accent hover:bg-accent/80 text-black`}
                        onClick={() => goToForm(sch)}
                    >
                        <span>Proceed</span>
                        <CircleArrowRight />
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
    ];

    useEffect(() => {
        listActiveAppraisals(token, setAppraisals, setError, setIsLoading)
    }, [record])

    console.log(appraisals)

    return (
        <div className='w-full rounded-lg overflow-auto px-2'>
            {
                isLoading || !appraisals ? <SkeletonComponent /> :
                <DataTable data={appraisals} columns={columns} filterArrs={datafilters} />
            }  
        </div>
    )
}

export default ListView