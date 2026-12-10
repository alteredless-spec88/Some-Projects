<template>
        <ul class="nav">
            <li v-for="nav in navs" :key="nav.id">
                <RouterLink to="/" v-if="nav.name==='Anasayfa'" 
                :class="{ active: nav.active }" @click="handleNavActive(nav.id)">
                <i class="bi bi-house-door-fill"></i>
                </RouterLink>
                <RouterLink v-else to="/" 
                :class="{ active: nav.active }" 
                @click="handleNavActive(nav.id)">{{ nav.name }}
                </RouterLink>
                 <RouterLink to="products" v-if="nav.name===''" 
                :class="{ active: nav.active }" 
                @click="handleNavActive(nav.id)">{{ nav.name }}
                </RouterLink>
            </li>
        </ul>
</template>
<script setup>
const router = useRouter();
import { navsData } from '@/data/data';
import { ref } from 'vue';
import { useRouter } from 'vue-router';


    const navs = ref(navsData);
    
    const handleNavActive = (id) => {
        navs.value.map ( nav => {
            nav.active = false;
            if (nav.id === id) nav.active = true
            return nav;
        });
    };
</script>
<style Scope>

.nav {
    display: flex;
}

.nav li {
    list-style: none;
    margin: 0 10px;
}

.nav li a {
    color: #ffffff;
    text-decoration: none;
    font-weight: 600;
    letter-spacing: 2px;
    cursor: pointer;
    transition: 0.3s;
}

.nav li:hover a,
.nav li a.active {
    color: var(--primary);
}
    
</style>