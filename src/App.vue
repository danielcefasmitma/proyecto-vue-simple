<script setup>
import Inicio from './views/Inicio.vue';
import Servicios from './views/Servicios.vue';
import Blog from './views/Blog.vue';
</script>

<template>
  <RouterLink to="/">INICIO</RouterLink>
  <RouterLink to="/servicios">SERVICIOS</RouterLink>
  <RouterLink to="/blog">BLOG</RouterLink>
  <router-view/>
</template>
