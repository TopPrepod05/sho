<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { API_URL } from '@/api.js'
const router = useRouter()

const login = ref('')
const password = ref('')
const errors = ref({})

async function reg() {
    errors.value = {}
    
    try {
        const res = await fetch(`${API_URL}/users`)
        const users = await res.json()
        const user = users.find(u => u.login == login.value && u.password == password.value)
        if (!user) {
            errors.value.password = 'Неверный логин или пароль.'
            return
        }
        localStorage.setItem('userId', user.id)
        router.push('products')
    }
    catch(ex) {
        errors.value.password = `Ошибка: ${ex}`
    }
}

</script>

<template>
    <section>
        <h2>ВХОД</h2>
        <form @submit.prevent="reg">
            <input type="text" v-model="login" 
                id="login" placeholder="Введите логин:">

            <p v-if="errors.login"> {{ errors.login }}</p>
            
            <input type="password" v-model="password" 
            id="pass" placeholder="Введите пароль:">

            <p v-if="errors.password"> {{ errors.password }}</p>

            <input type="submit" value="Начать путь!">
        </form>
    </section>
</template>

<style scoped>
section form {
    display: flex;
    flex-direction: column;
    gap: .5rem;
    width: 90%;
    margin: .5rem auto;
    
}

section form input:not([type='submit']) {
    border: none;
    border-radius: 1rem;
    padding: .4rem;
}

section form input[type='submit'] {
    width: 50%;
    margin: 1rem auto;
    color: var(--light-color);
    background: var(--primary-color);
    border: none;
    border-radius: 1rem;
    padding: .5rem 0;
    cursor: pointer;
    &:hover {background-color: var(--hover-color);}
    &:active {background-color: var(--press-color);}
}

@media (min-width: 720px) {
    section form {width: 30%;}
    section form input {font-size: 1.5rem;}
}

</style>