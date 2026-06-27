<script setup>
import ProductCard from '@/components/ProductCard.vue';
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router';
import { API_URL } from '@/api.js';
const router = useRouter()
const products = ref([])

async function getProducts() {
    try {
        const res = await fetch(`${API_URL}/products`)
        products.value = await res.json()
    }
    catch(ex) {
        console.log(`Ошибка: ${ex}`)
    }
}

onMounted(getProducts)

async function addToCart(productId) {
    try {
        const userId = localStorage.getItem('userId')
        if (!userId) return router.push('signin')
        await fetch(
            `${API_URL}/users/${userId}/cart`,
            {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({productId, quantity: 1})
            }
        )
        alert('Товар добавлен в корзину')
    }
    catch (ex) {
        console.log(ex)
    }
}


</script>

<template>
    <h2>Товары</h2>
    <div class="products-grid">
        <ProductCard v-for="prod in products" :key="prod.id" :product="prod" @add="addToCart" />
    </div>
</template>

<style scoped>
.products-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
}

@media (max-width: 720px) {
    .products-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>