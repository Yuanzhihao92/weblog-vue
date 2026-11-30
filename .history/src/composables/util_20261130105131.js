import 'element-plus/es/components/message/style/css'
import { ElMessage } from "element-plus";
import nprogress from 'nprogress';

export function showMessage(message='提示内容',type='success',customClass=''){
    return ElMessage({        
        message:message,
        type:type,
        customClass:customClass,
    })
}


export function showPageLoading(){
    nprogress.start();
}

export function hidePageLoading(){ 
    nprogress.done();
}