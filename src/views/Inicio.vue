<template>
  <div class="space-y-16 animate-fade-in">
    
    <!-- Hero Section -->
    <section class="text-center py-20 bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl border border-red-100 shadow-sm relative overflow-hidden">
      <!-- Decoración de fondo -->
      <div class="absolute top-0 right-0 text-9xl opacity-5 transform translate-x-4 -translate-y-4 rotate-12">🍔</div>
      <div class="absolute bottom-0 left-0 text-9xl opacity-5 transform -translate-x-4 translate-y-4 -rotate-12">🍟</div>

      <div class="relative z-10 px-4">
        <h1 class="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Sabor explosivo en <span class="text-red-600">Tiempo Récord</span>
        </h1>
        <p class="text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
          Bienvenido a <span class="font-bold text-red-600">BurgerBlitz</span>. Las hamburguesas más jugosas, las papas más crujientes y el delivery que llega antes de que te dé hambre.
        </p>
        
        <div class="flex flex-col sm:flex-row justify-center items-center gap-4">
          <RouterLink 
            to="/servicios" 
            class="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-red-500/30 transition-all duration-300 transform hover:-translate-y-1"
          >
            ¡Pedir Ahora! 🛵
          </RouterLink>
          <RouterLink 
            to="/blog" 
            class="w-full sm:w-auto bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold py-4 px-10 rounded-full shadow-md transition-all duration-300 transform hover:-translate-y-1"
          >
            Ver Promos 🎁
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Sección de Características -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
      
      <div class="p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:border-red-300 hover:shadow-xl transition-all duration-300 text-center group">
        <div class="w-20 h-20 mx-auto bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-6 text-4xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
          🔥
        </div>
        <h3 class="text-2xl font-bold text-gray-800 mb-3">A la Parrilla</h3>
        <p class="text-gray-600 leading-relaxed">
          Nuestra carne es 100% de res, cocinada a fuego vivo para ese sabor ahumado inconfundible que te hará agua la boca.
        </p>
      </div>
      
      <div class="p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:border-amber-300 hover:shadow-xl transition-all duration-300 text-center group">
        <div class="w-20 h-20 mx-auto bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-6 text-4xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
          ⚡
        </div>
        <h3 class="text-2xl font-bold text-gray-800 mb-3">Velocidad Blitz</h3>
        <p class="text-gray-600 leading-relaxed">
          Desde la parrilla hasta tu puerta. Nuestro sistema de preparación y entrega está optimizado para que comas caliente siempre.
        </p>
      </div>

      <div class="p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:border-green-300 hover:shadow-xl transition-all duration-300 text-center group">
        <div class="w-20 h-20 mx-auto bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 text-4xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
          🥑
        </div>
        <h3 class="text-2xl font-bold text-gray-800 mb-3">Ingredientes Frescos</h3>
        <p class="text-gray-600 leading-relaxed">
          Vegetales cortados en el momento, pan horneado del día y salsas caseras. La calidad no se negocia.
        </p>
      </div>

    </section>
  </div>
</template>