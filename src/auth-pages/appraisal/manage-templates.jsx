import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { fetchTemplates, previewTemplate } from '../../utils/formbuilder'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../../components/ui/dialog'
import { Button } from '../../components/ui/button'
import { CircleCheck, CirclePlus, CircleX, Edit, Search, Settings2 } from 'lucide-react'
import SkeletonComponent from '../../components/skeleton-component'
import DataTable from '../../components/data-table'
import NewTemplate from './new-template'
import ConfigureTemplateField from './configure-template-field'
import TemplatePreview from './template-preview'

const ManageTemplates = () => {

    const { token, record } = useContext(AppContext)

    const [templates, setTemplates] = useState([])
    const [error, setError] = useState()
    const [isLoading, setIsLoading] = useState(false)
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [view, setView] = useState('list')
    const [tmp, setTmp] = useState()

    const columns = [
        {
            accessorKey: 'title',
            header: 'Template',
            cell: ({ row }) => {
                const tmp = row.original;       
                return (
                    <div className='grid'>
                        <span className='text-lg font-extralight'>
                        { tmp?.title}
                        </span>
                    </div>
                    
                );
            },
            enableSorting: true,
        },
        {
            id: 'actions',
            cell: ({ row }) => {
              const tmp = row.original; 
              //const [isOpen, setIsOpen] = useState(false);
              //const [assignOpen, setAssignOpen] = useState(false);
    
              return (
                <div className="w-full flex justify-end items-center gap-3">
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button 
                                variant="outline"
                                className="rounded-full h-7 bg-gradient-to-br from-accent to-brand"
                            >
                                <span className='text-xs text-black'>Preview</span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="!w-[100vw] !h-[100vh] overflow-y-auto flex flex-col items-start !max-w-none aurora">
                            <DialogTitle>{tmp.title} preview</DialogTitle>
                            <TemplatePreview 
                                tmpid={tmp.id}
                                onSubmit={(values) => {
                                    // values = { [fieldId]: string }
                                    console.log(values)
                                }}
                            />
                        </DialogContent>
                    </Dialog>
                {
                    tmp?.status === 1 ?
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
                            <DialogTitle>Update template</DialogTitle>
                            <NewTemplate tmp={tmp} />
                        </DialogContent>
                    </Dialog>
                    <Settings2 
                        className='h-4 w-4 cursor-pointer' 
                        onClick={() => showConfigForm(tmp)}
                    />
                </div>
              );
            },
        },
    ];

    let datafilters = [
        {
            title: "title",
            placeholder: "filter templates..."
        },
    ];

    const showConfigForm = (tmplt) => {
        setTmp(tmplt)
        setView('form')
    }

    useEffect(() => {
        fetchTemplates(token, setTemplates, setError, setIsLoading)
    }, [record])

    return (
        <div className='w-full grid gap-4 p-4'>
            <div className='w-full flex p-2 justify-between items-center rounded-lg'>
                <span className='text-xl font-extralight'>Template builder</span>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button 
                            className="px-4 py-2 rounded-full flex items-center gap-1 bg-accent/80 hover:bg-accent shadow-lg text-foreground"
                        >
                            <CirclePlus className='text-foreground' />
                            <span>Template</span>
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogTitle>New template</DialogTitle>
                        <NewTemplate />
                    </DialogContent>
                </Dialog>
            </div>

        {
            view === 'list' ?
            <div className='w-full rounded-lg overflow-auto'>
                {
                    isLoading || !templates ? <SkeletonComponent /> :
                    <DataTable data={templates} columns={columns} filterArrs={datafilters} />
                }  
            </div> :
            <ConfigureTemplateField tmp={tmp} setView={setView} />
        }
            
        </div>
    )
}

export default ManageTemplates