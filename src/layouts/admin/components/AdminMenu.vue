<template>
    <div class="bg-slate-800 h-screen text-white transition-all" :style="{width:menuStore.menuWidth}">
        <div class="flex items-center justify-center h-[64px]">
            LOGO
        </div>

        <el-menu :default-active="defalutActive" @select="handleSelect" :collapse="isCollapse" :collapse-transition="false">
            <template v-for="(item,index) in menus" :key="index">
                <el-menu-item :index="item.path">
                    <el-icon>
                        <component :is="item.icon" />
                    </el-icon>
                    <span>{{ item.name }}</span>
                </el-menu-item>
            </template>
        </el-menu>

    </div>
</template>

<script lang="ts" setup>
import {
    Document,
    Menu as IconMenu,
    Location,
    Setting,
} from '@element-plus/icons-vue'

import { useMenuStore } from '@/stores/menu'

import { ref,computed } from 'vue'
import { useRoute,useRouter } from 'vue-router'

const menuStore = useMenuStore()
const route = useRoute()
const router = useRouter()
const isCollapse = computed(() =>  !(menuStore.menuWidth == '250px'))

const defalutActive = ref(route.path)

const menus = [
    {
        'name': '仪表盘',
        'icon': 'Monitor',
        'path': '/admin/index'
    },
    {
        'name': '文章管理',
        'icon': 'Document',
        'path': '/admin/article/list'
    },
    {
        'name': '分类管理',
        'icon': 'FolderOpened',
        'path': '/admin/category/list'
    },
    {
        'name': '标签管理',
        'icon': 'PriceTag',
        'path': '/admin/tag/list'
    },
    {
        'name': '博客设置',
        'icon': 'Setting',
        'path': '/admin/blog/setting'
    },

]

const handleSelect = (path)=>{
    router.push(path)
    console.log(path)
}


</script>


<style>
    .el-menu {
        background-color: rgb(30 41 59 / 1);
        border-right: 0;
    }

    .el-sub-menu__title {
        color: #fff;
    }

    .el-sub-menu__title:hover {
        background-color: #ffffff10;
    }

    .el-menu-item.is-active {
        /* background-color: var(--el-color-primary); */
        /* color: #fff; */
        text-color: var(--el-color-primary);
    }

    .el-menu-item.is-active:hover {
        /* background-color: var(--el-color-primary); */

    }

    .el-menu-item {
        color: #fff;
    }

    .el-menu-item:hover {
        background-color: #ffffff10;
}

</style>
