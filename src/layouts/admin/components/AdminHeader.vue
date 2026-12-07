<template>
    <div class="bg-white h-[64px] flex pr-4 border-b border-slate-200">

        <el-tooltip cless="box-item" effect="dark" content="收起菜单" placement="bottom">
            <div   class="w-[42px] h-[64px] cursor-pointer flex items-center justify-center text-gray-700 hover:bg-gray-200"  @click="handleMenuWidth">
                <el-icon>
                    <Fold v-if = "menuStore.menuWidth=='250px'" />
                    <Expand v-else/>
                </el-icon>
            </div>
        </el-tooltip>



        <div class="ml-auto flex">

            <el-tooltip class="box-item" effect="dark" content="刷新" placement="bottom">
                <div
                    class="w-[42px] h-[64px] cursor-pointer flex items-center justify-center text-gray-700 hover:bg-gray-200" @click="handleRefresh">
                    <el-icon>
                        <Refresh />
                    </el-icon>
                </div>

            </el-tooltip>

            <el-tooltip class="box-item" effect="dark" content="全屏" placement="bottom">
                <div
                    class="w-[42px] h-[64px] cursor-pointer flex items-center justify-center text-gray-700 hover:bg-gray-200" @click="toggle">
                    <el-icon>
                        <FullScreen v-if="!isFullscreen"/>
                        <Aim v-else/>
                    </el-icon>
                </div>

            </el-tooltip>


            <el-dropdown>
                <span class="el-dropdown-link flex items-center justify-center text-gray-700 text-xs">
                    <el-avatar :size="25"
                        src="https://img.quanxiaoha.com/quanxiaoha/f97361c0429d4bb1bc276ab835843065.jpg">Admin</el-avatar>
                    <el-icon class="el-icon--right">
                        <arrow-down />
                    </el-icon>
                </span>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item>修改密码</el-dropdown-item>
                        <el-dropdown-item>退出登录</el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>

        </div>

    </div>

</template>

<script setup>
import { useMenuStore } from '@/stores/menu';
import { useFullscreen } from '@vueuse/core';

const {isFullscreen,toggle} = useFullscreen();

const menuStore = useMenuStore();

const handleMenuWidth = () => {
    menuStore.handleMenuWidth()
}

const handleRefresh=()=> location.reload()



</script>