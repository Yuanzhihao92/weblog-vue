import Index from '@/pages/frontend/index.vue'
import Login from '@/pages/admin/login.vue'
import AdminIndex from '@/pages/admin/index.vue'
import Admin from '@/layouts/admin/admin.vue'
import { createRouter,createWebHashHistory } from 'vue-router'
import { patchProp } from 'vue'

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
    },
    {
        path:"/admin",
        component:Admin,
        children:[
            {
                path:"/admin/index",
                component:AdminIndex,
                meta:{
                    title:'admin 后台首页'
                }
            }
        ]

    }

]

//创建路由

const router = createRouter({
    history:createWebHashHistory(),
    routes,
})


export default router;