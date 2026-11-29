import Index from '@/pages/frontend/index.vue'
import Login from '@/pages/admin/login.vue'
import { createRouter,createWebHashHistory } from 'vue-router'

//统一声明路由

const routes = [
    {
        path:'/',
        component:Index,
        meta:{
            title:'weblog 首页'
        }
    },
    {
        path:'/login',
        component:Login,
        meta:{
            title:'weblog 登录'
        }
    }
]

//创建路由

const router = createRouter({
    history:createWebHashHistory(),
    routes,
})


export default router;