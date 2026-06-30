import { createRouter, createWebHistory } from "vue-router"
import Inicio from "./../views/Inicio.vue"
import Blog from "../views/Blog.vue"
import Servicios from "../views/Servicios.vue"

const routes = [
    {path: '/', component: Inicio},
    {path: '/blog', component: Blog},
    {path: '/servicios', component: Servicios}
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})