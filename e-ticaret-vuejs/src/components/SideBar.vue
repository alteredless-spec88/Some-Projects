<template>
    <div class="sideBar">
        <a class="menu" :class="{ active: active }"  @click.stop.prevent="handleToggleMenu">
            <i class="bi bi-menu-app-fill"></i>
        </a>
            <ul class="sclic">
                <li v-for="sclic in sclis" :key="sclic.id">
                    <a href="#"><i :class="sclic.icon"></i></a>
                </li>
            </ul>
    </div>
    <SideMenu :active = "active" />
</template>
<script setup>
import { ref } from 'vue';
import SideMenu from './SideMenu.vue';

const sclis = [
    { id: 1, icon: 'bi bi-meta' },
    { id: 2, icon: 'bi bi-twitter-x' },
    { id: 3, icon: 'bi bi-instagram' },
    { id: 4, icon: 'bi bi-facebook' },
];

const active = ref(false);

const handleToggleMenu = () => {
    active.value = !active.value;
};


</script>
<style scoped>

.sideBar {
    position: fixed;
    width: 5%;
    min-height: 100vh;
    padding: 30px;
    background: var(--primary);
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-direction: column;
    transition: 1s;
    z-index: 2000;
}

.menu {
    font-size: 1.6rem;
    color: #000000;
    z-index: 2000;
    transition: ease 1s;
}

.menu.active {
    transform: rotateZ(180deg);
}

.sclic {
    padding: 0;
    display: inline-flex;
    justify-content: flex-start;
    align-items: center;
    flex-direction: column;
    gap: 10px;
}

.sclic li {
    list-style: none;
}

.sclic li a {
    font-size: 1.5rem;
    color: #000000;
}
    
</style>