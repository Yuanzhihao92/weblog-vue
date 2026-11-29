import 'element-plus/es/components/message/style/css'
import { ElMessage } from "element-plus";

export function showMessage(message='提示内容',type='success',customClass=''){
    return ElMessage({        
        message:message,
        type:type,
        customClass:customClass,
    })
}