import router from '@/router/index'
import {getToken} from '@/composables/auth'
import { showMessage,showPageLoading,hidePageLoading } from '@/composables/util'


router.beforeEach((to, from, next) => {
    console.log('==>前置路由守卫')

    showPageLoading();
    let token = getToken()
    if(!token&&to.path.startsWith('/admin')){
        showMessage('请先登录', 'warning')
        next({path:'/login'})
    }else if(token&&to.path=='/login'){
        showMessage('请勿重复登录', 'warning')
        next({path:'/admin/index'})
    }else{
        next()
    }

    next()
})



router.afterEach((to,from)=>{
    hidePageLoading()
    let title = (to.meta.title?to.meta.title:'')+'-Weblog'
    document.title = title
})