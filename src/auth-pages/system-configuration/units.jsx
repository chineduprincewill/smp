import React, { useContext, useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../../components/ui/dialog'
import { Button } from '../../components/ui/button'
import { CheckCircle, CirclePlus, CircleX, Edit } from 'lucide-react'
import { AppContext } from '../../context/AppContext'
import { fetchUnits } from '../../utils/configurations'
import DataTable from '../../components/data-table'
import SkeletonComponent from '../../components/skeleton-component'
import NewUnitForm from '../settings/new-unit-form'

const Units = () => {

    const { token, record } = useContext(AppContext)
    const [units, setUnits] = useState();
    const [error, setError] = useState();
    const [fetching, setFetching] = useState(false);

    const columns = [
        {
            accessorKey: 'unit',
            header: 'Unit',
            enableSorting: true,
        },
        {
            accessorKey: 'directorate',
            header: 'Directorate',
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
                        <CheckCircle className='w-4 h-4 text-green-600' /> :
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
                            <NewUnitForm unt={acct} />
                        </DialogContent>
                    </Dialog>
                </div>
              );
            },
        },
    ];

    let datafilters = [
        
        {
            title: "unit",
            placeholder: "filter unit..."
        },
        {
            title: "directorate",
            placeholder: "filter directorate..."
        },
    ];

    useEffect(() => {
        fetchUnits(token, setUnits, setError, setFetching)
    }, [record])

    return (
        <div className='grid gap-4'>
            <div className='flex items-center justify-between'>
                <div className='grid md:flex md:items-center gap-2'>
                    <span className='hidden md:block text-xl font-extralight'>System configuration</span>
                    <span className='hidden md:block'>|</span>
                    <span className='text-xl font-extralight'>Units</span>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button 
                            className="px-4 py-2 rounded-full flex items-center gap-1 bg-accent/80 hover:bg-accent shadow-lg text-foreground"
                        >
                            <CirclePlus className='text-foreground' />
                            <span>Unit</span>
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogTitle>New Unit</DialogTitle>
                        <NewUnitForm />
                    </DialogContent>
                </Dialog>
            </div>

            <div className='w-full rounded-lg overflow-auto'>
                {
                    fetching || !units ? <SkeletonComponent /> :
                    <DataTable data={units} columns={columns} filterArrs={datafilters} />
                }  
            </div>
        </div>
    )
}

export default Units