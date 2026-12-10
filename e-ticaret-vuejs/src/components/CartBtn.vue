<template>
    <div class="cart-btn">
        <RouterLink to="/cart" class="cart"><i class="bi bi-cart2"></i></RouterLink>
        <span class="count">{{ cart.length }}</span>
        
    </div>
</template>

<script setup>

import { inject, ref } from 'vue';

const cart = ref(inject('cart'));

</script>

<style scoped>
.cart-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    transition: 0.5s;
}
/* Sepet Ayarları */
.cart {
    font-size: 30px;
    color: #ffffff;
}
/* Sepet İçindeki Ürün Sayısı Ayarları */
.count {
    font-size: 1rem;
    color: #ffffff;
    width: 30px;
    height: 30px;
    padding: 5px;
    border-radius: 50%;
    background: #e64ba7;
    display: flex;
    justify-content: center;
    align-items: center;
}

</style>