<template>
    <div class="bg-white h-[64px] flex pr-4 border-b border-slate-200">
        <el-icon>
            <Fold />

        </el-icon>

        <div class="ml-auto">
            <el-icon>
                <FullScreen />
            </el-icon>

            <el-dropdown>
                <span class="el-dropdown-link">
                    <el-avatar :size="25" src="https://img.quanxiaoha.com/quanxiaoha/f97361c0429d4bb1bc276ab835843065.jpg">Admin</el-avatar>
                    <el-icon class="el-icon--right">
                        <arrow-down />
                    </el-icon>
                </span>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item>Action 1</el-dropdown-item>
                        <el-dropdown-item>Action 2</el-dropdown-item>
                        <el-dropdown-item>Action 3</el-dropdown-item>
                        <el-dropdown-item disabled>Action 4</el-dropdown-item>
                        <el-dropdown-item divided>Action 5</el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>

        </div>



    </div>


</template>

<script setup lang="ts">

import { UserFilled } from '@element-plus/icons-vue'

</script>