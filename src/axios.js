import axios from "axios";
import { getToken } from "@/composables/auth";
import { showMessage } from "@/composables/util";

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
    let errorMessage = error.response.data.message || '请求失败'
    showMessage(errorMessage, 'error')
    return Promise.reject(error)
});

export default instance;