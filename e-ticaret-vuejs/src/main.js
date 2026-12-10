// Bootstrap enjektesi
import 'bootstrap/dist/css/bootstrap.min.css';

// Bootstrap İkonları
import 'bootstrap-icons/font/bootstrap-icons.css';

import './assets/main.css';

import { createApp } from 'vue';
import App from './views/App.vue';
import router from './router';

const app = createApp(App);
app.provide('cart', []);

app.use(router);

app.mount('#app');
