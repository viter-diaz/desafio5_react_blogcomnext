import axios from 'axios';

export const api  = axios.create({
    baseURL: 'https://ppilsiumwrwytkfwapuw.supabase.co/rest/v1',
    headers: {
        apikey: "sb_publishable_HoVjK-rHvcnRgXuPQREnPQ_l5i8hQU0",
        authorization: "Bearer sb_publishable_HoVjK-rHvcnRgXuPQREnPQ_l5i8hQU0"
    }
})