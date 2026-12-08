import axios from "axios";
const API_BASE = import.meta.env.VITE_BASE_URL || "https://api.example.com";

export const fetchDashboardStatistics = async ( token, setStatistics, setError, setLoading ) => {

    setLoading(true);
    try{
        //console.log(token)
        const response  = await axios.get(`${API_BASE}/dashboard-stats`,
            {
                headers: { 
                    'Accept' : 'application/json', 
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}` 
                }
            }
        );    
        //console.log(response.data);
        setStatistics(response.data);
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