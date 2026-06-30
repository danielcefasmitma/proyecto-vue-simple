<template>
  <div class="space-y-16 animate-fade-in">
    
    <!-- Encabezado -->
    <div class="text-center max-w-3xl mx-auto px-4">
      <h1 class="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
        Más que Hamburguesas
      </h1>
      <p class="text-lg text-gray-600">
        Ya sea que estés en pijama en tu sofá o planeando la fiesta del año, BurgerBlitz tiene una solución deliciosa para ti.
      </p>
    </div>

    <!-- Lista de Servicios -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      <!-- Delivery -->
      <div class="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 hover:border-red-300 hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row gap-6 group">
        <div class="shrink-0 w-20 h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center text-4xl group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
          🛵
        </div>
        <div>
          <h3 class="text-2xl font-bold text-gray-900 mb-3">Delivery Express</h3>
          <p class="text-gray-600 mb-4 text-sm leading-relaxed">
            Repartidores propios equipados con mochilas térmicas especiales. Tu comida llega intacta y humeante.
          </p>
          <ul class="space-y-2">
            <li class="flex items-center text-sm text-gray-700 font-medium">
              <span class="text-red-500 mr-2">✔</span> Rastreo en tiempo real
            </li>
            <li class="flex items-center text-sm text-gray-700 font-medium">
              <span class="text-red-500 mr-2">✔</span> Entregas en menos de 30 min
            </li>
          </ul>
        </div>
      </div>

      <!-- Eventos / Catering -->
      <div class="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 hover:border-amber-300 hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row gap-6 group">
        <div class="shrink-0 w-20 h-20 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center text-4xl group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
          🎉
        </div>
        <div>
          <h3 class="text-2xl font-bold text-gray-900 mb-3">Catering para Eventos</h3>
          <p class="text-gray-600 mb-4 text-sm leading-relaxed">
            Armamos mini-hamburguesas, mesas de salsas y barras de papas fritas para que tu cumpleaños o evento corporativo sea un éxito.
          </p>
          <ul class="space-y-2">
            <li class="flex items-center text-sm text-gray-700 font-medium">
              <span class="text-amber-500 mr-2">✔</span> Menú personalizado
            </li>
            <li class="flex items-center text-sm text-gray-700 font-medium">
              <span class="text-amber-500 mr-2">✔</span> Opciones vegetarianas
            </li>
          </ul>
        </div>
      </div>

      <!-- Food Truck -->
      <div class="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 hover:border-orange-300 hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row gap-6 group">
        <div class="shrink-0 w-20 h-20 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center text-4xl group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
          🚐
        </div>
        <div>
          <h3 class="text-2xl font-bold text-gray-900 mb-3">Blitz Truck</h3>
          <p class="text-gray-600 mb-4 text-sm leading-relaxed">
            Nuestro Food Truck móvil recorre la ciudad. Llevamos la experiencia completa a festivales, conciertos y ferias.
          </p>
          <ul class="space-y-2">
            <li class="flex items-center text-sm text-gray-700 font-medium">
              <span class="text-orange-500 mr-2">✔</span> Cocina completa sobre ruedas
            </li>
            <li class="flex items-center text-sm text-gray-700 font-medium">
              <span class="text-orange-500 mr-2">✔</span> Combos exclusivos de calle
            </li>
          </ul>
        </div>
      </div>

      <!-- Suscripción -->
      <div class="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 hover:border-purple-300 hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row gap-6 group">
        <div class="shrink-0 w-20 h-20 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center text-4xl group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
          ⭐
        </div>
        <div>
          <h3 class="text-2xl font-bold text-gray-900 mb-3">Club VIP Burger</h3>
          <p class="text-gray-600 mb-4 text-sm leading-relaxed">
            ¿Comes con nosotros seguido? Únete al club, acumula "Bites" y canjéalos por hamburguesas gratis y merch exclusivo.
          </p>
          <ul class="space-y-2">
            <li class="flex items-center text-sm text-gray-700 font-medium">
              <span class="text-purple-500 mr-2">✔</span> 10% de descuento en pedidos
            </li>
            <li class="flex items-center text-sm text-gray-700 font-medium">
              <span class="text-purple-500 mr-2">✔</span> Bebida gratis los martes
            </li>
          </ul>
        </div>
      </div>

    </div>

    <!-- Call to Action -->
    <div class="bg-red-600 rounded-3xl p-8 sm:p-12 text-center shadow-xl relative overflow-hidden">
      <div class="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 rounded-full bg-red-500 opacity-50 blur-3xl"></div>
      <div class="absolute bottom-0 left-0 -ml-8 -mb-8 w-40 h-40 rounded-full bg-orange-500 opacity-50 blur-3xl"></div>
      
      <div class="relative z-10">
        <h2 class="text-3xl md:text-4xl font-extrabold text-white mb-4">¿Se te antojó?</h2>
        <p class="text-red-100 mb-8 max-w-2xl mx-auto text-lg">
          No dejes para mañana la hamburguesa que te puedes comer hoy. Haz tu pedido ahora y descubre por qué somos los favoritos de la ciudad.
        </p>
        <button class="bg-amber-400 text-gray-900 hover:bg-amber-300 font-bold text-lg py-4 px-10 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
          Ver Menú Completo 🍟
        </button>
      </div>
    </div>

  </div>
</template>