import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Button } from '../../components/ui/button';
import { CircleCheck, CirclePlus, CircleX, Edit } from 'lucide-react';
import NewDirectorateForm from '../settings/new-directorate-form';
import { fetchDirectorates } from '../../utils/configurations';
import { toast } from 'sonner';
import SkeletonComponent from '../../components/skeleton-component';
import DataTable from '../../components/data-table';

const Directorates = () => {

    const { token, record } = useContext(AppContext)
    const [directorates, setDirectorates] = useState();
    const [error, setError] = useState();
    const [fetching, setFetching] = useState(false);

    const columns = [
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
                            <NewDirectorateForm dir={acct} />
                        </DialogContent>
                    </Dialog>
                </div>
              );
            },
        },
    ];

    let datafilters = [
        {
            title: "directorate",
            placeholder: "filter directorate..."
        },
    ];


    if(error){
        toast.error(JSON.stringify(error), {
            className: "!bg-red-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-red-700",
        });
        setError();
    }

    useEffect(() => {
        fetchDirectorates(token, setDirectorates, setError, setFetching)
    }, [record])

    return (
        <div className='grid gap-4'>
            <div className='flex items-center justify-between'>
                <div className='grid md:flex md:items-center gap-2'>
                    <span className='hidden md:block text-xl font-extralight'>System configuration</span>
                    <span className='hidden md:block'>|</span>
                    <span className='text-xl font-extralight'>Directorates</span>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button 
                            className="px-4 py-2 rounded-full flex items-center gap-1 bg-accent/80 hover:bg-accent shadow-lg text-foreground"
                        >
                            <CirclePlus className='text-foreground' />
                            <span>Directorate</span>
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogTitle>New Directorate</DialogTitle>
                        <NewDirectorateForm />
                    </DialogContent>
                </Dialog>
            </div>

            <div className='w-full rounded-lg overflow-auto'>
                {
                    fetching || !directorates ? <SkeletonComponent /> :
                    <DataTable data={directorates} columns={columns} filterArrs={datafilters} />
                }  
            </div>
        </div>
    )
}

export default Directorates