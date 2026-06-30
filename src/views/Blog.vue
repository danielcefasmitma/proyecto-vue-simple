<template>
  <div class="space-y-10 animate-fade-in">
    
    <!-- Encabezado del Blog -->
    <div class="text-center max-w-3xl mx-auto px-4">
      <h1 class="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
        Noticias Jugosas 🤤
      </h1>
      <p class="text-lg text-gray-600">
        Nuevas recetas, aperturas de sucursales, promociones locas y los secretos mejor guardados de nuestra cocina.
      </p>
    </div>

    <!-- Buscador -->
    <div class="max-w-md mx-auto">
      <div class="relative flex items-center w-full h-14 rounded-full focus-within:shadow-lg focus-within:border-red-400 bg-white border-2 border-gray-100 overflow-hidden transition-all duration-300">
        <div class="grid place-items-center h-full w-14 text-red-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          class="peer h-full w-full outline-none text-base text-gray-700 pr-4 bg-transparent placeholder-gray-400"
          type="text"
          placeholder="Buscar antojos (ej. Tocino, Salsas)..."
        />
      </div>
    </div>

    <!-- Cuadrícula de Artículos -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      
      <!-- Artículo 1 -->
      <article class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col group cursor-pointer">
        <div class="h-56 bg-gradient-to-br from-red-400 to-orange-500 flex items-center justify-center text-7xl group-hover:scale-105 transition-transform duration-500">
          🌶️
        </div>
        <div class="p-6 flex-1 flex flex-col">
          <span class="inline-block px-3 py-1 bg-red-100 text-red-600 text-xs font-bold rounded-full w-max mb-4">Secretos de Cocina</span>
          <h2 class="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-red-600 transition-colors">
            Revelamos el misterio: ¿Qué tiene la Salsa Blitz?
          </h2>
          <p class="text-gray-600 text-sm mb-6 flex-1 line-clamp-3">
            Ese toque picante y dulce que amas tiene una historia. Conoce los ingredientes (casi todos) que hacen a nuestra salsa la mejor compañera de tus papas.
          </p>
          <div class="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100 mt-auto">
            <span class="flex items-center"><span class="mr-2">⏱️</span> 3 min de lectura</span>
          </div>
        </div>
      </article>

      <!-- Artículo 2 -->
      <article class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col group cursor-pointer">
        <div class="h-56 bg-gradient-to-br from-amber-300 to-yellow-500 flex items-center justify-center text-7xl group-hover:scale-105 transition-transform duration-500">
          🧀
        </div>
        <div class="p-6 flex-1 flex flex-col">
          <span class="inline-block px-3 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-full w-max mb-4">Nuevos Lanzamientos</span>
          <h2 class="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-red-600 transition-colors">
            Llegó la "Cheddar Avalanche": Solo para valientes
          </h2>
          <p class="text-gray-600 text-sm mb-6 flex-1 line-clamp-3">
            Tres carnes, tocino crujiente y una avalancha literal de queso cheddar derretido. Te contamos cómo nació esta monstruosidad deliciosa.
          </p>
          <div class="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100 mt-auto">
            <span class="flex items-center"><span class="mr-2">⏱️</span> 2 min de lectura</span>
          </div>
        </div>
      </article>

      <!-- Artículo 3 -->
      <article class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col group cursor-pointer">
        <div class="h-56 bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center text-7xl group-hover:scale-105 transition-transform duration-500">
          🥗
        </div>
        <div class="p-6 flex-1 flex flex-col">
          <span class="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full w-max mb-4">Estilo de Vida</span>
          <h2 class="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-red-600 transition-colors">
            ¿Es posible comer fast food y no romper la dieta?
          </h2>
          <p class="text-gray-600 text-sm mb-6 flex-1 line-clamp-3">
            Analizamos nuestro menú para traerte las opciones más ligeras. Ensaladas frescas, pollo a la parrilla y alternativas sin pan que te sorprenderán.
          </p>
          <div class="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100 mt-auto">
            <span class="flex items-center"><span class="mr-2">⏱️</span> 5 min de lectura</span>
          </div>
        </div>
      </article>

    </div>
  </div>
</template>