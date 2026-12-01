<template>
    <el-container>
        <el-aside>
            <AdminMenu></AdminMenu>
        </el-aside>

        <el-container>
            
            <el-header>
                <AdminHeader>
                    
                </AdminHeader>
            </el-header>

            <el-main>
                标签导航栏

                <router-view></router-view>


            </el-main>

            <el-footer>底部</el-footer>

        </el-container>

    </el-container>

</template>

<script setup>
import AdminFooterd from './components/AdminFooter.vue';
import AdminHeader from './components/AdminHeader.vue';
import AdminHeader from './components/AdminHeader.vue';
import AdminMenu from './components/AdminMenu.vue';
import AdminTagList from './components/AdminTagList.vue';

</script>