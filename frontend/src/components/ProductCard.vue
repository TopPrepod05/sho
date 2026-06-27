<script setup>
import { RouterLink } from 'vue-router';
defineProps({
    product: {
        type: Object,
        required: true
    }
})

defineEmits(['add'])
</script>

<template>
    <article class="product-card">
        <RouterLink :to="`/products/${product.id}`" class="product-image">
            <img :src="product.image">
        </RouterLink>

        <RouterLink :to="`/products/${product.id}`" class="product-name">
            {{ product.name }}
        </RouterLink>

        <p class="product-price">${{ product.price }}</p>
        <button class="product-btn" @click="$emit('add', product.id)">В корзину</button>
    </article>
</template>

<style scoped>
.product-card {
    display: flex;
    flex-direction: column;
    gap: .5rem;
    border-radius: 1rem;
    padding: 1rem;
    transition: box-shadow .2s, transform .2s;
    &:hover {
        box-shadow: 0 5px 15px var(--dark-color);
        transform: translateY(-2px);
    }
}
.product-image {
    aspect-ratio: 3 / 4;
    overflow: hidden;
    border-radius: .5rem;
}
.product-image img {
    object-fit: cover;
    width: 100%;
    height: 100%;
}

.product-name {
    font-size: 1.1rem;
    font-weight: 400;
    text-decoration: none;
    color: var(--muted-color);
}

.product-price {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--primary-color);
}

.product-btn {
    padding: .5rem;
    border: none;
    border-radius: 2rem;
    background-color: var(--primary-color);
    color: var(--light-color);
    cursor: pointer;
    translate: background-color .2s;
    &:hover {background-color: var(--hover-color);}
    &:active {background-color: var(--press-color);}
}
</style>