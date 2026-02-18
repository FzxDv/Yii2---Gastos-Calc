document.addEventListener('DOMContentLoaded', mosttrarGastos);

function obtenerGastos() {
    return JSON.parse(localStorage.getItem('gastos')) || [];
}

function guardarGastos(gastos) {
    localStorage.setItem('gastos', JSON.stringify(gastos));
}

function agregarGasto() {
    const fecha = document.getElementById('fecha').value;
    const categoria = document.getElementById('categoria').value;
    const descripcion = document.getElementById('descripcion').value;
    const monto = parseFloat(document.getElementById('monto').value);

    if (!fecha || !categoria || isNaN(monto)) return alert('Por favor, completa todos los campos correctamente.');

    const gastos = obtenerGastos();
    gastos.push({ fecha, categoria, descripcion, monto });
    guardarGastos(gastos);

    document.getElementById("fecha").value = '';
    document.getElementById("categoria").value = '';
    document.getElementById("descripcion").value = '';
    document.getElementById("monto").value = '';
    mostrarGastos();
}

function mostrarGastos() {
    const lista = document.getElementById("lista-gastos");
    const total = document.getElementById("total-gastos");
    const gastos = obtenerGastos();

    lista.innerHTML = '';
    let totalGastado = 0;

    gastos.forEach((gasto, index) => {
        const li = document.createElement("li");
        li.className = "bg-zinc.100 p-3 list-group-item d-flex justify-content-between align-items-center";
        li.innerHTML = `
            <div>
                <strong>${gasto.categoria}</strong> - S/ ${gasto.monto.toFixed(2)}<br>
                <small>${gasto.fecha} - ${gasto.descripcion}</small>
            </div>
            <button onclick="eliminarGasto(${index})" class="text-red-500">🗑️</button>
        `;

        lista.appendChild(li);
        totalGastado += gasto.monto;
    });

    total.textContent = totalGastado.toFixed(2);
}
function eliminarGasto(index) {
    const gastos = obtenerGastos();
    gastos.splice(index, 1);
    guardarGastos(gastos);
    mostrarGastos();
}