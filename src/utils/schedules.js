import axios from "axios";
const API_BASE = import.meta.env.VITE_BASE_URL || "https://api.example.com";

export const scheduleReview = async ( token, data, setSuccess, setError, setSchedulling ) => {

    setSchedulling(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/schedule-review`,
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

    setSchedulling(false);
}

export const publishScheduleUpdate = async ( token, data, setSuccess, setError, setUpdating ) => {

    setUpdating(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/publish-schedule`,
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

export const listSchedules = async ( token, setSchedules, setError, setIsLoading ) => {

    setIsLoading(true);
    try{
        //console.log(token)
        const response  = await axios.get(`${API_BASE}/schedules`,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setSchedules(response.data);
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


export const getAllScheduleSubmissions = async ( token, data, setRequests, setError, setIsLoading ) => {
    setIsLoading(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/schedule-submissions`,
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