const inputTarea = document.getElementById('tarea');
const btnAñadir = document.getElementById('añadir');
const lista = document.getElementById('lista');

btnAñadir.addEventListener('click', () => {
    const tarea = inputTarea.value;
    if (tarea !== '') {
        const li = document.createElement('li');
        li.textContent = tarea;
        lista.appendChild(li);
        inputTarea.value = '';
    }
});