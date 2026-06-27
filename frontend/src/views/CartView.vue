<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { API_URL } from '@/api.js';
import CartCard from '@/components/CartCard.vue';

const router = useRouter();
const cart = ref([]);
const userId = localStorage.getItem('userId');
const total = computed(() =>
  cart.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
);

async function getCart() {
  if (!userId) return router.push('signin');
  const response = await fetch(`${API_URL}/users/${userId}`);
  const user = await response.json();
  cart.value = user.cart;
}

async function removeProduct(productId) {
  const response = await fetch(`${API_URL}/users/${userId}/cart`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId })
  });
  const user = await response.json();
  cart.value = user.cart;
}

async function clearCart() {
  await fetch(`${API_URL}/users/${userId}/cart/clear`, { method: 'DELETE' });
  cart.value = [];
}
async function buyAll() {
  alert(`Сумма покупки ${total.value} ₽`);
  await clearCart();
}

onMounted(getCart);
</script>

<template>
    <h2>Корзина</h2>
    <div class="cart">
        <CartCard 
            v-for="item in cart"
            :key="item.product.id"
            :item="item" 
            @remove="removeProduct"
        />
    </div>
    <div class="summary">
        <p class="sum">{{ total }}₽</p>
        <button class="btn-del" @click="clearCart">Удалить всё</button>
        <button class="btn-buy" @click="buyAll">Купить всё</button>
    </div>

</template>