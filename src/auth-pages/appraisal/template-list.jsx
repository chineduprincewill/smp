import React, { useContext, useEffect, useMemo, useState } from 'react'
import { fetchTemplateCategoris, fetchTemplateFields } from '../../utils/formbuilder'
import { AppContext } from '../../context/AppContext'
import ComboboxComponent from '../../components/combobox-component'
import { ArrowDownUp, CircleCheck, CircleX, Edit } from 'lucide-react'
import SkeletonComponent from '../../components/skeleton-component'
import DataTable from '../../components/data-table'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../../components/ui/dialog'
import ReorderField from './reorder-field'

const TemplateList = ({ tmp, isUpdated, setFld }) => {

    const { token, record } = useContext(AppContext)
    const [fields, setFields] = useState([])
    const [categories, setCategories] = useState([])
    const [error, setError] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [category, setCategory] = useState(null)
    const [isReordered, setIsReordered] = useState()

    const columns = useMemo(() => [
        {
            accessorKey: 'field_title',
            header: 'Field',
            cell: ({ row }) => {
                const fld = row.original;
                return (
                    <div className='grid gap-0'>
                        <span className='text-xs font-extralight text-muted-foreground'>{fld?.category}</span>
                        <span className='text-lg font-extralight'>{fld.field_title}</span>
                    </div>
                );
            },
            enableSorting: true,
        },
        {
            id: 'actions',
            cell: ({ row }) => {
                const fld = row.original;
                return (
                    <div className="w-full flex justify-end items-center gap-3">
                        {fld?.status === 1
                            ? <CircleCheck className='w-4 h-4 text-green-600' />
                            : <CircleX className='w-4 h-4 text-red-600' />}
                        <Edit className="h-4 w-4 cursor-pointer" onClick={() => setFld(fld)} />
                        <Dialog>
                            <DialogTrigger asChild>
                                <div className='p-1 rounded-full bg-foreground/10 hover:bg-foreground/20'>
                                    <ArrowDownUp className='!w-4 !h-4 cursor-pointer' />
                                </div>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogTitle>Reorder field</DialogTitle>
                                <ReorderField fld={fld} setIsReordered={setIsReordered} />
                            </DialogContent>
                        </Dialog>
                        
                    </div>
                );
            },
        },
    ], [setFld]);

    const datafilters = useMemo(() => [
        { title: "field_title", placeholder: "filter field..." },
    ], []);

    // ✅ synchronous memo, correct deps
    const filterCategory = useMemo(() => {
        if (!Array.isArray(fields)) return [];
        return category
            ? fields.filter(fld => fld.category === category)
            : fields;
    }, [fields, category]);

    useEffect(() => {
        fetchTemplateFields(token, { template_id: tmp.id }, setFields, setError, setIsLoading);
    }, [isUpdated, isReordered, token]);

    useEffect(() => {
        if (!tmp?.id) return;
        fetchTemplateCategoris(token, { template_id: tmp.id }, setCategories, setError, setIsLoading);
    }, [isUpdated, token, tmp?.id]);

    return (
        <div className='w-full grid gap-4 pl-4 pt-0 pb-4 border-l'>
            <div className='w-full flex'>
                <div className='w-1/2'>
                    <ComboboxComponent
                        comboOptions={categories}
                        value={category}
                        setValue={setCategory}
                        placeholder={"Search & select field category"}
                        size="small"
                    />
                </div>
            </div>
            <div className='w-full rounded-lg overflow-y-scroll h-[75vh] pr-4'>
                {isLoading
                    ? <SkeletonComponent />
                    : <DataTable data={filterCategory} columns={columns} filterArrs={datafilters} />}
            </div>
        </div>
    )
}

export default TemplateList