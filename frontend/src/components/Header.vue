<script setup>
import Auth from './Auth.vue';
import Logo from './Logo.vue';
import Navigation from './Navigation.vue';
</script>

<template>
    <header>
        <div class="header-content">
            <Logo />
            <Navigation />
            <Auth />
        </div>
    </header>
</template>

<style scoped>
.header-content {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    padding: 1rem 4rem;
    gap: 1rem;
}

@media (max-width: 720px) {
    .header-content {
        grid-template-columns: 1fr;
    }
}

</style>