let tareas = [
    { id: 1, descripcion: 'Lavar la loza', completado: false },
    { id: 2, descripcion: 'Ir al gimnasio', completado: false },
    { id: 3, descripcion: 'Sacar a pasear a los perros', completado: true }
];

function renderizarTareas() {
    const contenedor = document.getElementById('lista-tareas');
    let html = '';

    for (let tarea of tareas) {
        const claseTexto = tarea.completado ? 'completed' : '';
        const checked = tarea.completado ? 'checked' : '';

        html += `
            <div class="task-item list-group-item">
                <div class="d-flex align-items-center">
                    <input type="checkbox" class="form-check-input me-2" data-id="${tarea.id}" ${checked}>
                    <span class="${claseTexto}">${tarea.descripcion}</span>
                </div>
                <div class="btn-group">
                    <button class="btn btn-sm btn-outline-danger" onclick="borrarTarea(${tarea.id})">
                        <i class="fas fa-trash"></i> Borrar
                    </button>
                </div>
            </div>
        `;
    }

    contenedor.innerHTML = html;
    actualizarContadores();

    document.querySelectorAll('input[type=checkbox]').forEach(checkbox => {
        checkbox.addEventListener('change', function(event) {
            const id = parseInt(this.dataset.id);
            cambiarEstadoTarea(id, this.checked);
        });
    });
}

function actualizarContadores() {
    const total = tareas.length;
    const realizadas = tareas.filter(t => t.completado).length;
    document.getElementById('total-tareas').textContent = total;
    document.getElementById('tareas-realizadas').textContent = realizadas;
}

function agregarTarea() {
    const input = document.getElementById('nuevaTareaInput');
    const descripcion = input.value.trim();

    if (descripcion === '') {
        alert('Por favor escribe una descripción para la tarea.');
        return;
    }

    const nuevaTarea = {
        id: Date.now() + Math.floor(Math.random() * 1000),
        descripcion: descripcion,
        completado: false
    };

    tareas.push(nuevaTarea);
    input.value = '';
    renderizarTareas();
}

function borrarTarea(id) {
    const index = tareas.findIndex(t => t.id === id);
    if (index !== -1) {
        tareas.splice(index, 1);
        renderizarTareas();
    }
}

function cambiarEstadoTarea(id, completado) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea) {
        tarea.completado = completado;
        renderizarTareas();
    }
}

document.getElementById('agregarTareaBtn').addEventListener('click', agregarTarea);
document.getElementById('nuevaTareaInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        agregarTarea();
    }
});

renderizarTareas();