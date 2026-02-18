<?php   $this->title = 'Gastos'; ?>

<div class="container mx-auto mt-10 p-4">
    <h1 class="text-2xl font-bold mb-4">Registro de Gastos</h1>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
      <input type="date" id="fecha" class="border p-2 rounded w-full" />
        <input type="text" id="categoria" placeholder="Categoría" class="border p-2 rounded w-full" />
        <input type="text" id="descripcion" placeholder="Descripción" class="border p-2 rounded w-full" />
        <input type="number" id="monto" placeholder="Monto S/" class="border p-2 rounded w-full" />
    </div>

    <button onclick="agregarGasto()" class="bg-green-600 text-white px-4 py-2 rounded">Agregar Gasto</button>

    <h2 class="text-xl font-semibold mt-6">🧾 Lista de Gastos</h2>
    <ul id="lista-gastos" class="mt-4 space-y-2"></ul>

    <h3 class="text-lg font-bold mt-6">💰 Total: S/ <span id="total-gastos">0.00</span></h3>
</div>

<script src="/js/gastos.js"></script>