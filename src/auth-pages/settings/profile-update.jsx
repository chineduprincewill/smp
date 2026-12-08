import React, { useContext, useEffect, useState } from 'react'
import ErrorAlert from '../../components/error-alert'
import { Label } from '../../components/ui/label'
import { Input } from '../../components/ui/input'
import { AppContext } from '../../context/AppContext'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '../../components/ui/select'
import { Button } from '../../components/ui/button'
import { getSupervisors, updateUserProfile } from '../../utils/users'
import ComboboxComponent from '../../components/combobox-component'
import { activeDesignations, activeDirectorates, directorateUnits } from '../../utils/configurations'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'

const ProfileUpdate = () => {

    const { token, user } = useContext(AppContext)
    const navigate = useNavigate()

    const userdata = JSON.parse(user)

    const toDateInputValue = (value) => {
        if (!value) return ''
        // Handles "2023-12-04 00:00:00", "2023-12-04T00:00:00Z", "2023-12-04"
        const date = new Date(String(value).replace(' ', 'T'))
        if (isNaN(date.getTime())) return ''
        return date.toISOString().slice(0, 10)   // "YYYY-MM-DD"
    }

    const [error, setError] = useState()
    const [success, setSuccess] = useState()
    const [supervisors, setSupervisors] = useState()
    const [directorates, setDirectorates] = useState([])
    const [designations, setDesignations] = useState([])
    const [units, setUnits] = useState([])
    const [office, setOffice] = useState(userdata.office ?? '')
    const [fullname, setFullname] = useState(userdata.fullname ?? '')
    const [email, setEmail] = useState(userdata.email ?? '')
    const [mobile, setMobile] = useState(userdata.mobile ?? '')
    const [job_title, setJob_title] = useState(userdata.job_title ?? '')
    const [directorate, setDirectorate] = useState(userdata.directorate ?? '')
    const [unit, setUnit] = useState(userdata.unit ?? '')
    const [date_joined_org, setDate_joined_org] = useState(toDateInputValue(userdata.date_joined_org) ?? '')
    const [supervisor, setSupervisor] = useState(userdata.supervisor ?? '')
    const [isLoading, setIsLoading] = useState(false)
    const [fetching, setFetching] = useState(false)
    const [updating, setUpdating] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()

        const data = {
            office,
            fullname,
            mobile,
            job_title,
            directorate,
            unit,
            date_joined_org: date_joined_org ? `${date_joined_org} 00:00:00` : null,
            supervisor
        }

        //console.log(data)
        updateUserProfile(token, data, setSuccess, setError, setUpdating)
    }

    if(success){
        toast.success("You have successfully updated your profile. You will be signed out shortly!", {
            className: "!bg-green-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-green-700",
        });
        setSuccess();
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_user')
        setTimeout(() => navigate('/'), 3000)
    }

    if(error){
        toast.error(JSON.stringify(error), {
            className: "!bg-red-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-red-700",
        });
        setError();
    }

    useEffect(() => {
        getSupervisors(token, setSupervisors, setError, setIsLoading);
        activeDirectorates(token, setDirectorates, setError, setIsLoading)
        activeDesignations(token, setDesignations, setError, setIsLoading)
    }, [])

    useEffect(() => {
        directorate && directorateUnits(token, { directorate }, setUnits, setError, setFetching)
    }, [directorate])

    return (
        <div className='w-full grid gap-4'>
            <h1 className='text-xl font-extralight'>Profile information update</h1>
        {
            error && <ErrorAlert error={error} />
        }
            <form onSubmit={handleSubmit} className='grid gap-4 md:flex md:flex-wrap md:items-center'>
                <div className="space-y-2 w-full md:w-[32%]">
                    <Label htmlFor="email" className="text-sm font-medium">
                        Office location
                    </Label>
                    <Select
                        value={office} // Reflects the current state
                        onValueChange={setOffice} // Updates the state on selection
                        required
                    >
                        <SelectTrigger  className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl">
                            <SelectValue placeholder={"Select your office location"} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectLabel>Office location</SelectLabel>
                                <SelectItem value="HQ">HQ</SelectItem>
                                <SelectItem value="Benue">Benue</SelectItem>
                                <SelectItem value="Plateau">Plateau</SelectItem>
                                <SelectItem value="Ogun">Ogun</SelectItem>
                                <SelectItem value="Oyo">Oyo</SelectItem>
                                <SelectItem value="Ondo">Ondo</SelectItem>
                                <SelectItem value="Lagos">Lagos</SelectItem>
                            </SelectGroup>
                        </SelectContent>
                    </Select> 
                </div>
                <div className="space-y-2 w-full md:w-[32%]">
                    <Label htmlFor="email" className="text-sm font-medium">
                        Fullname
                    </Label>
                    <Input
                        id="fullname"
                        type="text"
                        value={fullname ?? ''}
                        placeholder="Enter your fullname"
                        onChange={(e) => setFullname(e.target.value)}
                        className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                        required
                    />     
                </div>
                <div className="space-y-2 w-full md:w-[32%]">
                    <Label htmlFor="email" className="text-sm font-medium">
                        Email
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email ?? ''}
                        className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                        required
                    />     
                </div>
                <div className="space-y-2 w-full md:w-[32%]">
                    <Label htmlFor="email" className="text-sm font-medium">
                        Mobile No.
                    </Label>
                    <Input
                        id="mobile"
                        type="text"
                        placeholder="+2348012345678"
                        value={mobile ?? ''}
                        onChange={(e) => setMobile(e.target.value)}
                        className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                        required
                    />     
                </div>
                <div className="space-y-2 w-full md:w-[32%]">
                    <Label htmlFor="email" className="text-sm font-medium">
                        Designation
                    </Label>
                    <Select
                        value={job_title} // Reflects the current state
                        onValueChange={setJob_title} // Updates the state on selection
                        required
                    >
                        <SelectTrigger  className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl">
                            <SelectValue placeholder={"Select a designation"} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectLabel>Designation</SelectLabel>
                            {
                                designations && designations.length > 0 && designations.map(dir => (
                                    <SelectItem key={dir.id} value={dir.title}>{dir.title}</SelectItem>
                                ))
                            }
                            </SelectGroup>
                        </SelectContent>
                    </Select> 
                </div>
                <div className="space-y-2 w-full md:w-[32%]">
                    <Label htmlFor="email" className="text-sm font-medium">
                        Directorate
                    </Label>
                    <Select
                        value={directorate} // Reflects the current state
                        onValueChange={setDirectorate} // Updates the state on selection
                        required
                    >
                        <SelectTrigger  className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl">
                            <SelectValue placeholder={"Select a directorate"} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectLabel>Directorate</SelectLabel>
                            {
                                directorates && directorates.length > 0 && directorates.map(dir => (
                                    <SelectItem key={dir.id} value={dir.directorate}>{dir.directorate}</SelectItem>
                                ))
                            }
                            </SelectGroup>
                        </SelectContent>
                    </Select> 
                </div>
                <div className="space-y-2 w-full md:w-[32%]">
                    <Label htmlFor="email" className="text-sm font-medium">
                        Unit
                    </Label>
                    <Select
                        value={unit} // Reflects the current state
                        onValueChange={setUnit} // Updates the state on selection
                    >
                        <SelectTrigger  className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl">
                            <SelectValue placeholder={"Select a unit"} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectLabel>Unit</SelectLabel>
                            {
                                units && units.length > 0 && units.map(unt => (
                                    <SelectItem key={unt.id} value={unt.unit}>{unt.unit}</SelectItem>
                                ))
                            }
                            </SelectGroup>
                        </SelectContent>
                    </Select> 
                </div>
                <div className="space-y-2 grid w-full md:w-[32%]">
                    <Label htmlFor="email" className="text-sm font-medium">
                        Supervisor
                    </Label>
                    <ComboboxComponent 
                        comboOptions={supervisors && supervisors} 
                        value={supervisor} 
                        setValue={setSupervisor} 
                        placeholder={"Search & select your supervisor"}  
                    />     
                </div>
                <div className="space-y-2 grid w-full md:w-[32%]">
                    <Label htmlFor="email" className="text-sm font-medium">
                        Date joined organization
                    </Label>
                    <Input
                        type="date"
                        value={date_joined_org}
                        onChange={(e) => setDate_joined_org(e.target.value)}
                        required
                        className="h-14 bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                    />     
                </div>
                <div className="space-y-2 w-full mt-4">
                    <Button
                        type="submit"
                        disabled={updating}
                        className="w-full md:w-[32%] h-14 bg-gradient-to-br from-accent to-brand hover:from-accent/70 hover:to-brand/70 font-semibold transition disabled:opacity-70 rounded-2xl"
                    >
                        {updating ? (
                        <span className="flex items-center gap-2">
                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Updating...
                        </span>
                        ) : (
                        "Update"
                        )}
                    </Button>
                </div>
            </form>
        </div>
    )
}

export default ProfileUpdate