<template>
    <el-container>
        <el-aside>左边栏</el-aside>

        <el-container>
            
            <el-header>
                头部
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
    
</script>