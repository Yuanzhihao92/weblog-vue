import axios from "axios";
import { getToken } from "@/composables/auth";

const instance = axios.create({
    baseURL: "/api",
    timeout: 7000,
})

instance.interceptors.request.use(function(config){
    const token = 
    return config;
},function(error){
    return Promise.reject(error)
});

instance.interceptors.response.use(function(response){

    return response;
},function(error){
    
    return Promise.reject(error)
});

export default instance;