import React, { useContext, useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../../components/ui/dialog'
import { Button } from '../../components/ui/button'
import { CircleCheck, CirclePlus, CircleX, Edit } from 'lucide-react'
import { fetchDesignations } from '../../utils/configurations'
import SkeletonComponent from '../../components/skeleton-component'
import DataTable from '../../components/data-table'
import { AppContext } from '../../context/AppContext'
import NewDesignationForm from './new-designation-form'

const Designation = () => {

    const { token, record } = useContext(AppContext)
    const [designations, setDesignations] = useState();
    const [error, setError] = useState();
    const [fetching, setFetching] = useState(false);

    const columns = [
        {
            accessorKey: 'title',
            header: 'Designation',
            enableSorting: true,
        },
        {
            id: 'actions',
            cell: ({ row }) => {
              const acct = row.original; 
              //const [isOpen, setIsOpen] = useState(false);
              //const [assignOpen, setAssignOpen] = useState(false);
    
              return (
                <div className="w-full flex justify-end items-center gap-3">
                {
                    acct?.status === 1 ?
                        <CircleCheck className='w-4 h-4 text-green-600' /> :
                        <CircleX className='w-4 h-4 text-red-600' />
                }
                    <Dialog>
                        <DialogTrigger asChild>
                            <Edit 
                                className="h-4 w-4 cursor-pointer" 
                            />
                        </DialogTrigger>
                        <DialogContent>
                            <DialogTitle></DialogTitle>
                            <NewDesignationForm desig={acct} />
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
            placeholder: "filter designation..."
        },
    ];

    useEffect(() => {
        fetchDesignations(token, setDesignations, setError, setFetching)
    }, [record])


    return (
        <div className='grid gap-4'>
            <div className='flex items-center justify-between'>
                <div className='grid md:flex md:items-center gap-2'>
                    <span className='hidden md:block text-xl font-extralight'>System configuration</span>
                    <span className='hidden md:block'>|</span>
                    <span className='text-xl font-extralight'>Designations</span>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button 
                            className="px-4 py-2 rounded-full flex items-center gap-1 bg-accent/80 hover:bg-accent shadow-lg text-foreground"
                        >
                            <CirclePlus className='text-foreground' />
                            <span>Designation</span>
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogTitle>New Designation</DialogTitle>
                        <NewDesignationForm />
                    </DialogContent>
                </Dialog>
            </div>

            <div className='w-full rounded-lg overflow-auto'>
                {
                    fetching || !designations ? <SkeletonComponent /> :
                    <DataTable data={designations} columns={columns} filterArrs={datafilters} />
                }  
            </div>
        </div>
    )
}

export default Designation