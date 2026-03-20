import { createApp } from 'vue';
import App from './App.vue';
import { router } from '@/router';

// Opcion 1:
const app = createApp(App);
// Router se está utilizando como plugin en la App Vue.
app.use(router);

app.mount('#app');

// Opción 2:
// createApp(App).use(router).mount('#app');
