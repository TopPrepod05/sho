<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { API_URL } from '@/api.js';

const router = useRouter();
const name = ref('');
const price = ref('');
const description = ref('');
const image = ref(null);
const fileInput = ref(null);
const error = ref('');

function selectImage(event) {
  image.value = event.target.files[0];
}

async function addProduct() {
  try {
    const formData = new FormData();
    formData.append('name', name.value);
    formData.append('price', price.value);
    formData.append('description', description.value);

    if (image.value) formData.append('image', image.value);

    const response = await fetch(`${API_URL}/products`, {
      method: 'POST',
      body: formData
    });
    const product = await response.json();

    if (!response.ok) throw new Error(product.message);

    router.push(`products`);
  } catch (err) {
    error.value = err.message;
  }
}
</script>

<template>
  <h1>Добавление товара</h1>
  <form class="form" @submit.prevent="addProduct">
    <label class="field">Название <input v-model="name" required></label>
    <label class="field">Цена <input v-model="price" type="number" min="0" required></label>
    <label class="field">Описание <textarea v-model="description"></textarea></label>

    <div class="file-row">
      <input ref="fileInput" type="file" accept="image/*" hidden @change="selectImage">
      <button type="button" @click="fileInput.click()">Добавить изображение</button>
      <span v-if="image">{{ image.name }}</span>
    </div>
i
    <button type="submit">Добавить товар</button>
  </form>
  <p v-if="error" class="message error">{{ error }}</p>
</template>