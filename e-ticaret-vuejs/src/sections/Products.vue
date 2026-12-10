<template>
    <section id="products" class="product">
        <div class="container">
            <div class="row">
                <h4 class="section-title">Ürünler</h4>
            </div>
            <div class="row mt-4">
                <div class="col-xl-3 col-lg-4 col-md-6 mt-4" v-for="item in items" :key="item.id">
                    <ItemCard :item="item" />
                </div>
            </div>
        </div>
    </section>
</template>
<script setup>
import ItemCard from '@/components/ItemCard.vue';
import {onMounted, ref} from 'vue';

const items = ref ([]);

onMounted(() => {
    fetch( `http://localhost:3000/items` )
    .then ( res => res.json ())
    .then ( data => (items.value = data) )
    .catch ( e => console.log (e.message) );
});

</script>
<style scoped>
.products {
    background: #1e1e1e !important;
}
    
</style>