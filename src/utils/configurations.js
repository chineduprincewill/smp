import axios from "axios";
const API_BASE = import.meta.env.VITE_BASE_URL || "https://api.example.com";

export const fetchDirectorates = async ( token, setDirectorates, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.get(`${API_BASE}/directorates`,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setDirectorates(response.data);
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

export const activeDirectorates = async ( token, setDirectorates, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.get(`${API_BASE}/active-directorates`,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setDirectorates(response.data);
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

export const fetchUnits = async ( token, setUnits, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.get(`${API_BASE}/units`,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setUnits(response.data);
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

export const activeUnits = async ( token, setUnits, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.get(`${API_BASE}/active-units`,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setUnits(response.data);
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

export const directorateUnits = async ( token, data, setUnits, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/directorate-units`,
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
        setUnits(response.data);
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

export const newUnit = async ( token, data, setSuccess, setError, setSubmitting ) => {

    setSubmitting(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/unit`,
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

    setSubmitting(false);
}

export const newDirectorate = async ( token, data, setSuccess, setError, setSubmitting ) => {

    setSubmitting(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/directorate`,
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

    setSubmitting(false);
}

export const fetchDesignations = async ( token, setDesignations, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.get(`${API_BASE}/designations`,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setDesignations(response.data);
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

export const activeDesignations = async ( token, setDesignations, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.get(`${API_BASE}/active-designations`,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setDesignations(response.data);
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

export const newDesignation = async ( token, data, setSuccess, setError, setSubmitting ) => {

    setSubmitting(true);
    try{
        //console.log(token)
        const response  = await axios.post(`${API_BASE}/designation`,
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

    setSubmitting(false);
}