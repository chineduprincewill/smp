import axios from "axios";
const API_BASE = import.meta.env.VITE_BASE_URL || "https://api.example.com";

export const fetchTemplates = async ( token, setTemplates, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.get(`${API_BASE}/templates`,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setTemplates(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setLoading(false);
}

export const updateTemplate = async ( token, data, setSuccess, setError, setUpdating ) => {

    setUpdating(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/template`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setSuccess(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setUpdating(false);
}

export const fetchTemplateCategoris = async ( token, data, setCategories, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/template-categories`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setCategories(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setLoading(false);
}

export const fetchTemplateTitles = async ( token, data, setTitles, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/template-titles`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setTitles(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setLoading(false);
}

export const fetchField_triggers = async ( token, data, setTriggers, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/field-triggers`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setTriggers(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setLoading(false);
}

export const fetchTrigger_values = async ( token, data, setTriggervalues, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/trigger-values`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setTriggervalues(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setLoading(false);
}

export const updateTemplateField = async ( token, data, setSuccess, setError, setUpdating ) => {

    setUpdating(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/template-field`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setSuccess(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setUpdating(false);
}

export const fetchTemplateFields = async ( token, data, setFields, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/template-fields`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setFields(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setLoading(false);
}

export const previewTemplate = async ( token, data, setData, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/preview-template`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setData(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setLoading(false);
}

export const reorderTemplateField = async ( token, data, setSuccess, setError, setUpdating ) => {

    setUpdating(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/reorder-field`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setSuccess(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setUpdating(false);
}
export const listActiveAppraisals = async ( token, setAppraisals, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.get(`${API_BASE}/active-schedules`,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setAppraisals(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setLoading(false);
}

export const getAppraisal = async (schedule_id, token) => {
    const response = await axios.post(
        `${API_BASE}/get-submission`,
        { schedule_id },
        {
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${token}`,
            },
        }
    )
    return response.data
}

export const getScheduleSubmission = async ( token, data, setSubmission, setError, setIsLoading ) => {

    setIsLoading(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/get-submission`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setSubmission(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setIsLoading(false);
}

export const getAppraiseeSubmission = async ( token, data, setSubmission, setError, setIsLoading ) => {

    setIsLoading(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/appraisee-submission`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setSubmission(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setIsLoading(false);
}

export const getTemplateForm = async (token, template_id) => {
    const response = await axios.post(
        `${API_BASE}/template-form`,
        { template_id },
        {
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${token}`,
            },
        }
    )
    return response.data
}

export const submitRecord = async (token, data) => {
    const response = await axios.post(
        `${API_BASE}/submit-form`,
        data,
        {
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${token}`,
            },
        }
    )
    return response.data
}

export const fetchReviewRequests = async ( token, setRequests, setError, setIsLoading ) => {
    setIsLoading(true);
    try{
        //console.log(token)
        const response  = await axios.get(`${API_BASE}/review-requests`,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setRequests(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setIsLoading(false);
}

export const confirmAppraisalAcknowledgement = async ( token, data, setSuccess, setError, setIsUpdating ) => {
    setIsUpdating(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/acknowledge`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setSuccess(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setIsUpdating(false);
}

export const checkIfHigherSupervisorIsRequired = async ( token, data, setVal, setError, setIsChecking ) => {
    setIsChecking(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/higher-supervisor`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setVal(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setIsChecking(false);
}

export const higerSupervisorRequired = async (token, template_id) => {
    const response = await axios.post(
        `${API_BASE}/higher-supervisor`,
        { template_id },
        {
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${token}`,
            },
        }
    )
    return response.data
}


export const sendToHigherSupervisor = async ( token, data, setSuccess, setError, setUpdating ) => {
    setUpdating(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/send-to-higher-supervisor`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setSuccess(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setUpdating(false);
}


export const fetchEndorsementRequests = async ( token, setRequests, setError, setIsLoading ) => {
    setIsLoading(true);
    try{
        //console.log(token)
        const response  = await axios.get(`${API_BASE}/endorsement-requests`,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setRequests(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setIsLoading(false);
}

export const endorseAppraisal = async ( token, data, setSuccess, setError, setUpdating ) => {
    setUpdating(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/endorse-appraisal`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setSuccess(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setUpdating(false);
}

export const revertSubmission = async ( token, data, setSuccess, setError, setReverting ) => {
    setReverting(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/revert-submission`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setSuccess(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setReverting(false);
}

export const getAppraisalDescription = async ( token, data, setDescription, setError, setFetching ) => {
    setFetching(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/appraisal-description`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setDescription(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setFetching(false);
}

export const finalizeAppraisal = async ( token, data, setSuccess, setError, setFinalizing ) => {
    setFinalizing(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/finalize-appraisal`,
            data,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setSuccess(response.data);
    }
    catch (err) {
        if (!err?.response) {
            setError('No Response from Server');
        } else {
            console.log(err.response.data);
            setError(err.response.data);
        }
    }

    setFinalizing(false);
}