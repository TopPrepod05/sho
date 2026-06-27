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
    if (login.value.trim() == '') {
        errors.value.login = 'Логин пуст'
    }
    else if (login.value.trim().length <= 5) {
        errors.value.login = 'Логин слишком короткий'
    }

    try {
        const res = await fetch(`${API_URL}/users`)
        const users = await res.json()
        const user = users.find(u => u.login == login.value)
        if (user) {
            errors.value.login = 'Пользователь существует!'
        }
    }
    catch(ex) {
        errors.value.password = `Ошибка: ${ex}`
    }


    if (password.value.length < 8) {
        errors.value.password = 'пароль должен быть от 8 символов'
    }

    if (Object.keys(errors.value).length > 0) return

    await fetch(
        `${API_URL}/users`,
        {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({login: login.value, password: password.value})
        }
    )

    router.push('signin')


}

</script>



<template>
    <section>
        <h2>Регистрация</h2>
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