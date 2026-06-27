<script setup>
import { RouterLink } from 'vue-router';
</script>


<template>
    <div class="auth">
        <RouterLink class="sin" to="/signin">Вход</RouterLink>
        <RouterLink class="sup" to="/signup">Регистрация</RouterLink>
    </div>
</template>

<style scoped>
.auth {
    display: flex;
    justify-content: right;
    gap: 1rem;
}

.auth a {
    padding: .65rem .9rem;
    border-radius: 1rem;
    text-decoration: none;
    transition: .2s;
    color: var(--light-color);
    text-align: center;
}
.sin {
    background-color: var(--primary-color);
    &:hover {background-color: var(--hover-color);}
}
.sup {
    background-color: var(--secondary-color);
    &:hover {background-color: var(--secondary-hover-color);}
}

@media (max-width: 720px) {
    .auth {
        flex-direction: column;
        justify-content: center;
        gap: .5rem
    }
}
</style>