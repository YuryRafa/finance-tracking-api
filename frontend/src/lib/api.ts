import axios from 'axios';

const url = import.meta.env.VITE_API_URL;


const apiClient = axios.create({
    baseURL: url,
    timeout: 10000,
    headers:  {
        "Content-Type": "application/json",
    },

})