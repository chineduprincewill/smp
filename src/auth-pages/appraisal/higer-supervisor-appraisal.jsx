import React, { useContext, useEffect, useState } from 'react'
import { checkIfHigherSupervisorIsRequired, higerSupervisorRequired } from '../../utils/formbuilder'
import { AppContext } from '../../context/AppContext'
import { Button } from '../../components/ui/button'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../../components/ui/dialog'
import HigherSupervisorUpdate from './higher-supervisor-update'
import EndorseAppraisal from '../dashboard/endorse-appraisal'

const HigherSupervisorAppraisal = ({ req }) => {

    const { token, user } = useContext(AppContext)
    const userdata = JSON.parse(user)
    const [val, setVal] = useState()
    const [isChecking, setIsChecking] = useState(false)
    const [error, setError] = useState()

    useEffect(() => {
        req.template_id && checkIfHigherSupervisorIsRequired(token, { template_id: req.template_id }, setVal, setError, setIsChecking)
    }, [])

    console.log(val)
    
    return (
        <div>
        {
            val && val === 1 ?
            (
                req.higher_supervisor ?
                (
                    req.higher_supervisor_endorsed ?
                    <Button
                        variant="outline"
                        className="text-xs"
                    >
                        <span>Endorsed by {req.higher_supervisor}</span>
                    </Button> :
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button
                                variant="outline"
                                className="text-xs grid gap-0"
                            >
                                <span>Endorsement pending...</span>
                            </Button>
                        </DialogTrigger>
                    {
                        req.higher_supervisor === userdata.email &&
                        <DialogContent>
                            <DialogTitle>Endorse {req.fullname}'s appraisal</DialogTitle>
                            <EndorseAppraisal app={req} />
                        </DialogContent>
                    }
                    </Dialog>
                     
                )
                    : 
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button
                                variant="outline"
                                className="text-xs"
                            >
                                <span>Send to higher supervisor</span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogTitle>Send to higher supervisor for endorsement</DialogTitle>
                            <HigherSupervisorUpdate id={req.id} />
                        </DialogContent>
                    </Dialog>
                    
            ) : <></>
        }    
        </div>
    )
}

export default HigherSupervisorAppraisal