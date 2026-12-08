import { Button } from '../../components/ui/button'
import { CircleArrowLeft, CircleCheck, CircleCheckBig, CircleChevronRight, CirclePlus, CircleX, List, Printer } from 'lucide-react'
import {
  getAppraisal,
  getAppraiseeSubmission,
  getScheduleSubmission,
  getTemplateForm,
  previewTemplate,
  //submitAppraisal,
} from '../../utils/formbuilder'
import TemplateFormPage from '../../components/form/template-form-page'
import { useContext, useEffect, useRef, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import SkeletonComponent from '../../components/skeleton-component'
import { format } from 'date-fns'
import SubmissionSummary from './submission-summary'
import { downloadElementAsPdf } from '../../utils/downloadAsPdf'
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from '../../components/ui/dialog'
import AppraisalAcknowledgement from './appraisal-acknowledgement'

const FormView = ({ setView, schedule_id, template, sub }) => {

    const { token, user } = useContext(AppContext)
    const [showform, setShowform] = useState(false)
    const [submission, setSubmission] = useState()
    const [error, setError] = useState()
    const [isLoading, setIsLoading] = useState(false)
    const [showsummary, setShowsummary] = useState(false)
    const [templateFields, setTemplateFields] = useState()
    const [downloading, setDownloading] = useState(false)
    const [role, setRole] = useState()
    const summaryRef = useRef()
    const template_id = sub ? template.template_id : template;

    //let appraisalRecord;

    const handleDownload = async () => {
        setDownloading(true);
        try {
        await downloadElementAsPdf(summaryRef.current, template.title, {
            orientation: 'portrait',
        });
        } finally {
            setDownloading(false);
        }
    };

    const summaryView = () => {
        setShowsummary(true)
        setShowform(false)
    }

    const formView = () => {
        setShowform(true)
        setShowsummary(false)
    }

    //const templateFields = getTemplateForm(token, template)

    useEffect(() => {
        previewTemplate(token, { template_id }, setTemplateFields, setError, setIsLoading)
    }, [])

    useEffect(() => {
        sub ?
        getAppraiseeSubmission(token, { id:sub.id }, setSubmission, setError, setIsLoading) :
        getScheduleSubmission(token, { schedule_id }, setSubmission, setError, setIsLoading)
    }, [])

    useEffect(() => {
        submission && submission.supervisor === JSON.parse(user).email ? setRole('appraiser') : setRole('appraisee');
    }, [submission])

    console.log(submission && submission.supervisor)
    console.log(JSON.parse(user).email)
    console.log(role)

    return (
        <div className="w-full grid gap-4 px-2">
            <div className="w-full flex items-center justify-between">
                <span className="text-2xl">{sub && sub.fullname}</span>
                <Button
                variant="outline"
                className="rounded-full bg-gradient-to-br from-accent to-brand text-black hover:text-gray-800"
                onClick={() => setView('list')}
                >
                <div className="flex items-center gap-1">
                    <CircleArrowLeft />
                    <span>Back To List</span>
                </div>
                </Button>
            </div>

        {
            //!sub && 
            (isLoading ? 
                <SkeletonComponent /> :
                (//!showform &&
                    (submission && Object.keys(submission).length > 0 ?
                        <div className='p-4 rounded-2xl border border-accent/20 bg-accent/20 hover:bg-accent/30 grid gap-2'>
                            <span className='text-2xl'>Form has already been submitted!</span>
                            <span className='text-sm text-muted-foreground'>Appraisee's rating is {(submission.appraisee_total)} submitted on {format(submission.created_at, 'PPP')}</span>
                        {
                            submission.supervisor_submitted ?
                            <span className='text-sm'>Appraiser/supervisor has rated {(submission.appraiser_total)} on {format(submission.supervisor_submitted, 'PPP')}</span> :
                            <span className='text-sm text-muted-foreground'>Awaiting appraiser's rating...</span>
                        }
                            <div className='grid md:flex gap-4 md:items-center'>
                                <Button
                                    variant="outline"
                                    className="max-w-max rounded-full flex items-center gap-1"
                                    onClick={() => formView()}
                                >
                                    <span>Click here to view form</span>
                                    <CircleChevronRight />
                                </Button>
                                <Button
                                    variant="outline"
                                    className="max-w-max rounded-full flex items-center gap-1"
                                    onClick={() => summaryView()}
                                >
                                    <span>Summary</span>
                                    <List />
                                </Button>
                            {
                                submission.supervisor_submitted && submission.user_accepted === 0 && JSON.parse(user).id === submission.user_id ?
                                <div className='grid md:flex gap-4 md:items-center'>
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className="max-w-max rounded-full flex items-center gap-1"
                                            >
                                                <span>Acknowledge rating</span>
                                                <CircleCheck className='text-green-600' />
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>Acknowledgement</DialogHeader>
                                            <AppraisalAcknowledgement sid={submission.id} />
                                        </DialogContent>
                                    </Dialog>
                                    
                                </div>
                                : 
                                (submission.user_accepted === 1 &&
                                <Button
                                    variant="outline"
                                    className="max-w-max bg-gradient-to-br from-accent to-brand rounded-full flex items-center gap-1 text-white"
                                >
                                    <span>Acknowledged</span>
                                    <CircleCheckBig className='text-white' />
                                </Button>)
                            } 
                            </div>
                        </div> :
                        <div className='p-4 rounded-2xl border border-accent/20 bg-brand/20 hover:bg-brand/30 grid gap-4'>
                            <span className='text-2xl'>You are yet to submit your form!</span>
                            <Button
                                variant="outline"
                                className="max-w-max rounded-full flex items-center gap-1"
                                onClick={() => setShowform(true)}
                            >
                                <span>Click here to fill the form</span>
                                <CirclePlus />
                            </Button> 
                        </div>)))
        }

            <div className="w-full">
            {
                (showform) &&
                <TemplateFormPage
                    schedule_id={schedule_id}
                    templateId={sub ? sub.template_id : template.id}
                    //recordId={record.id}
                    role={role}                 // 'appraisee' or 'appraiser' from the schedule
                    fetchRecord={submission}
                    //fetchFields={getTemplateForm(token, template.id)}
                    title={null}                          // already shown above
                    onSuccess={() => setView('list')}
                />
            }
            </div>

        {
            showsummary &&
            <div className='grid gap-2'>
                <div className='flex items-center justify-end gap-4'>
                    <div className='p-1 rounded-full bg-background/50 hover:bg-background cursor-pointer'>
                        <Printer 
                            className='w-4 h-4'
                            onClick={() => handleDownload()}
                        />
                    </div>
                    <div className='p-1 rounded-full bg-background/50 hover:bg-background cursor-pointer'>
                        <CircleX 
                            className='w-4 h-4 text-red-600' 
                            onClick={() => setShowsummary(false)}
                        />
                    </div>
                </div>
                <div className="print-area" ref={summaryRef}  >
                    <SubmissionSummary 
                        user_id={submission.user_id}
                        data={templateFields && templateFields}
                        values={JSON.parse(submission.formdata)}   // [{ id, field_value }, ...] — handled automatically
                        title={template.title}
                    />
                </div>
            </div>
        }
        </div>
    )
}

export default FormView