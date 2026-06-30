<script setup>
import { ref } from 'vue';

// Estado reactivo para controlar si el menú móvil está abierto o cerrado
const menuAbierto = ref(false);

// Función para cerrar el menú al hacer clic en un enlace (útil en móviles)
const cerrarMenu = () => {
  menuAbierto.value = false;
};
</script>

<template>
  <div class="min-h-screen bg-stone-50 font-sans text-gray-800 flex flex-col selection:bg-red-200 selection:text-red-900">
    
    <!-- Barra de Navegación -->
    <header class="bg-white shadow-md sticky top-0 z-50 border-b-4 border-red-600">
      <nav class="container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        
        <!-- Logotipo / Título -->
        <RouterLink to="/" @click="cerrarMenu" class="text-3xl font-extrabold text-red-600 tracking-tighter flex items-center gap-2 hover:scale-105 transition-transform duration-300">
          <span>BurgerBlitz</span>
          <span class="text-2xl">🍔</span>
        </RouterLink>

        <!-- Navegación de Escritorio (Oculta en móviles) -->
        <div class="hidden md:flex space-x-8 items-center">
          <RouterLink 
            to="/" 
            class="text-gray-500 hover:text-red-600 font-bold transition-colors duration-200 text-lg"
            active-class="text-red-600 border-b-2 border-red-600 pb-1"
          >
            INICIO
          </RouterLink>
          
          <RouterLink 
            to="/servicios" 
            class="text-gray-500 hover:text-red-600 font-bold transition-colors duration-200 text-lg"
            active-class="text-red-600 border-b-2 border-red-600 pb-1"
          >
            SERVICIOS
          </RouterLink>
          
          <RouterLink 
            to="/blog" 
            class="text-gray-500 hover:text-red-600 font-bold transition-colors duration-200 text-lg"
            active-class="text-red-600 border-b-2 border-red-600 pb-1"
          >
            BLOG
          </RouterLink>
        </div>

        <!-- Botón de CTA (Oculto en móviles) -->
        <button class="bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold py-2 px-6 rounded-full shadow-md transition-all duration-300 transform hover:scale-105 hidden md:block">
          Pedir ya 🛵
        </button>

        <!-- Botón Hamburguesa para Móviles -->
        <button 
          @click="menuAbierto = !menuAbierto" 
          class="md:hidden p-2 text-red-600 focus:outline-none focus:ring-2 focus:ring-red-200 rounded-lg transition-colors"
        >
          <!-- Ícono de Hamburguesa (Abrir) -->
          <svg v-if="!menuAbierto" xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <!-- Ícono de X (Cerrar) -->
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

      </nav>

      <!-- Menú Desplegable para Móviles -->
      <transition 
        enter-active-class="transition duration-200 ease-out" 
        enter-from-class="transform -translate-y-4 opacity-0" 
        enter-to-class="transform translate-y-0 opacity-100" 
        leave-active-class="transition duration-150 ease-in" 
        leave-from-class="transform translate-y-0 opacity-100" 
        leave-to-class="transform -translate-y-4 opacity-0"
      >
        <div v-show="menuAbierto" class="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-6 space-y-2 shadow-inner absolute w-full">
          <RouterLink 
            to="/" 
            @click="cerrarMenu"
            class="block px-4 py-3 rounded-xl text-lg font-bold text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
            active-class="text-red-600 bg-red-50"
          >
            INICIO
          </RouterLink>
          
          <RouterLink 
            to="/servicios" 
            @click="cerrarMenu"
            class="block px-4 py-3 rounded-xl text-lg font-bold text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
            active-class="text-red-600 bg-red-50"
          >
            SERVICIOS
          </RouterLink>
          
          <RouterLink 
            to="/blog" 
            @click="cerrarMenu"
            class="block px-4 py-3 rounded-xl text-lg font-bold text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
            active-class="text-red-600 bg-red-50"
          >
            BLOG
          </RouterLink>

          <!-- Botón de CTA en versión móvil -->
          <button class="w-full mt-4 bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold py-3 px-6 rounded-xl shadow-md transition-all duration-300">
            Pedir ya 🛵
          </button>
        </div>
      </transition>
    </header>

    <!-- Contenido Principal -->
    <main class="container mx-auto px-4 sm:px-6 py-10 flex-grow relative z-10">
      <router-view/>
    </main>

    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-400 py-8 text-center mt-auto border-t-4 border-amber-400">
      <p class="font-bold text-white mb-2">BurgerBlitz © 2026</p>
      <p class="text-sm">Hecho con extra queso y Vue 3. Todos los derechos reservados.</p>
    </footer>

  </div>
</template>