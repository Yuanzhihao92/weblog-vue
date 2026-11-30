import router from '@/router/index'
import {getToken} from '@/composables/auth'
import { showMessage } from '@/composables/util'

router.beforeEach((to, from, next) => {
    console.log('==>前置路由守卫')

    next()
})



router.afterEach((to,from)=>{
    let title = (to.meta.title?to.meta.title:'')+'-Weblog'
    document.title = title
})