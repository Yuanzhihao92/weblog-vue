import axios from "axios";
import { getToken } from "@/composables/auth";

const instance = axios.create({
    baseURL: "/api",
    timeout: 7000,
})

instance.interceptors.request.use(function(config){
    const token = getToken();
    console.log('添加到请求头的token：', token);
    if(token){
        config.headers['Authorization'] = token;
    }

    return config;
},function(error){
    return Promise.reject(error)
});

instance.interceptors.response.use(function(response){
    return response.data;
},function(error){
    
    return Promise.reject(error)
});

export default instance;