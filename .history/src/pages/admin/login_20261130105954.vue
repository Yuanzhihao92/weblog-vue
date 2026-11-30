<template>
    <div class = "grid grid-cols-2 h-screen">
        <div class = "col-span-2 order-2 p-10 md:col-span-1 md:order-1 bg-black ">
            <div class="flex justify-center items-center h-full flex-col animate__animated animate__bounceInLeft animate__fast">
                <h2 class="font-bold text-4xl mb-7 text-white">博客登录</h2>
                <p class="text-white">Spring Boot + Mybatis Plus + Vue 3.2 + Vite 4开发的前后端分离博客</p>
                <img src="@/assets/sun.png" class="w-2/3">
            </div>
        </div>
        <div class = "col-span-2 order-1 p-10 md:col-span-1 md:order-2 bg-white">
            <div class="flex justify-center items-center h-full flex-col animate__animated animate__bounceInRight animate__fast">
                <h1 class="font-bold text-4xl mb-5">欢迎回来</h1>

                <div class="flex items-center justify-center mb-7 text-gray-400 space-x-2">
                    <span class="h-[1px] w-16 bg-gray-200"></span>
                    <span>账号密码登录</span>
                    <span class="h-[1px] w-16 bg-gray-200"></span>
                </div>

                <el-form class="w-5/6 md:w-2/5" ref="formRef" :rules = "rules" :model = "form">
                    <el-form-item " prop = 'username'>
                        <el-input size="large" v-model="form.username" placeholder="请输入用户名" :prefix-icon="User" Clear/>
                    </el-form-item>
                    <el-form-item prop = 'password'>
                        <el-input size="large" type="password" v-model="form.password" placeholder="请输入密码" :prefix-icon="Lock" clearable show-password/>
                    </el-form-item>
                    <el-form-item>
                        <el-button class="w-full" size="large" type="primary" :loading = "loading" @click="onSubmit">登录</el-button>
                    </el-form-item> 

                </el-form>
            </div>
        </div>
    </div>
</template>

<script setup>

import { Lock, User } from '@element-plus/icons-vue';


import {login} from '@/api/admin/user'
import { ref,reactive,onMounted,onBeforeUnmount } from 'vue';

import{useRouter} from 'vue-router'

import { showMessage} from '@/composables/util'

import { setToken } from '@/composables/auth';


const router = useRouter()

const form = reactive({
    username: '',
    password: ''
})

const formRef = ref(null)

const rules = {
    username:[
        {
            required: true,
            message: '用户名不能为空',
            trigger:'blur'
        }
    ],
    password:[
        {
            required: true,
            message: '密码不能为空',
            trigger:'blur'
        }
    ]
}

const loading = ref(false)

const onSubmit = () => {
    console.log("登录")

    formRef.value.validate((valid)=>{
            if(!valid){
                console.log("表单验证不通过")
                return false
            }
            loading.value = true

            login(form.username, form.password).then((res) => {
            console.log(res)
            if(res.success == true){
                showMessage("登录成功")

                let token = res.data.token
                setToken(token)

                router.push('/admin/index')
            }else{
                let ret = res.data.message
                showMessage(ret, 'error')
            }
        }).finally(()=>{
            loading.value = false
        })
    })
}

function onKeyUp(e){
    console.log(e)
    if(e.key == 'Enter'){
        onSubmit()
    }
}

onMounted(()=>{
    console.log("添加键盘监听")
    document.addEventListener('keyup', onKeyUp)
})

onBeforeUnmount(()=>{
    console.log("移除键盘监听")
    document.removeEventListener('keyup', onKeyUp)
})


</script>