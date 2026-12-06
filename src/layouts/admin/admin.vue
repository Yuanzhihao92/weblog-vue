<template>
    <el-container>
        <el-aside>
            <AdminMenu></AdminMenu>
        </el-aside>

        <el-container>
            
            <el-header>
                <AdminHeader></AdminHeader>
            </el-header>

            <el-main>
                <AdminTagList></AdminTagList>

                <router-view></router-view>


            </el-main>

            <el-footer>
                <AdminFooterd></AdminFooterd>
            </el-footer>

        </el-container>

    </el-container>

</template>

<script setup>
import AdminFooterd from './components/AdminFooter.vue';
import AdminHeader from './components/AdminHeader.vue';
import AdminMenu from './components/AdminMenu.vue';
import AdminTagList from './components/AdminTagList.vue';

</script>



<style scoped>

.el-header{
    padding: 0!important;
}

</style>