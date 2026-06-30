import { createApp } from 'vue'
// import './style.css'
import App from './App.vue'// Importa principal raiz(del arbol de vistas?)
import { router } from './router/index.js' // importa el enrutador 

createApp(App).use(router).mount('#app') //(habilitacion de rutas)
