import Index from '@/pages/frontend/index.vue'
import Login from '@/pages/admin/login.vue'
import AdminIndex from '@/pages/admin/index.vue'
import Admin from '@/layouts/admin/admin.vue'
import articleList from '@/pages/admin/article-list.vue'
import blogSetting from '@/pages/admin/blog-setting.vue'
import categoryList from '@/pages/admin/category-list.vue'
import tagList from '@/pages/admin/tag-list.vue'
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
            },
            {
                path:"/admin/article/list",
                component:articleList,
                meta:{
                    title:'文章管理'
                }
            },
            {
                path:"/admin/category/list",
                component:categoryList,
                meta:{
                    title:'分类管理'
                }
            },
            {
                path:"/admin/tag/list",
                component:tagList,
                meta:{
                    title:'标签管理'
                }
            },
            {
                path:"/admin/blog/setting",
                component:blogSetting,
                meta:{
                    title:'博客设置'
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