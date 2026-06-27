<script setup>
import { RouterLink } from 'vue-router';
import { imagePath } from '@/api.js';
defineProps({
    item: {
        type: Object,
        required: true
    }
})

defineEmits(['remove'])
</script>

<template>
    <article class="cart-card">
        <RouterLink class="card-image" 
            :to="`/products/${item.product.id}`">
            <img :src="imagePath(item.product.image)">
        </RouterLink>

        <div class="info">
            <RouterLink class="card-name"
                :to="`/products/${item.product.id}`">
                {{ item.product.name }}
            </RouterLink>
            <p class="card-price">{{ item.product.price }}</p>
        </div>
        <button @click="$emit('remove', item.product.id)">Удалить</button>
    </article>
</template>

<style scoped>
.cart-card {
    display: flex;
}
</style>