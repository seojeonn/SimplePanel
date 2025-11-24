const uploadForm = document.getElementById('uploadForm');
const uploadMsg = document.getElementById('uploadMsg');

uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fileInput = document.getElementById('archivo');

    if(!fileInput.files || fileInput.files.length === 0) {
        uploadMsg.textContent = 'No se envió nada.';
        return;
    }

    const formData = new FormData(uploadForm);
    try{
        const res = await fetch(uploadForm.action, { method: 'POST', body: formData });
        const text = await res.text();
        uploadMsg.textContent = text;
    }catch{
        uploadMsg.textContent = 'Error al subir.';
    }
});

const resultado = document.getElementById('resultado');

document.getElementById('btnTodas').addEventListener('click', async () => {
    const res = await fetch('../backend/api_all.php');
    const data = await res.json();
    mostrarLista(data);
});

document.getElementById('btnPorId').addEventListener('click', async () => {
    const id = document.getElementById('buscarId').value;
    if (!id) { resultado.textContent = 'Ingresa un ID.'; return; }
    const res = await fetch(`../backend/api_by_id.php?id=${encodeURIComponent(id)}`);
    const data = await res.json();
    mostrarItemOuMensaje(data);
});

document.getElementById('btnPorNombre').addEventListener('click', async () => {
    const nombre = document.getElementById('buscarNombre').value.trim();
    if (!nombre) { resultado.textContent = 'Ingresa un nombre.'; return; }
    const res = await fetch(`../backend/api_by_name.php?nombre=${encodeURIComponent(nombre)}`);
    const data = await res.json();
    mostrarListaOuMensaje(data);
});

function mostrarLista(lista){
    if(!Array.isArray(lista)){ resultado.textContent = 'Respuesta inválida.'; return; }
    resultado.innerHTML = lista.map(item => `
        <div class="card">
        <strong>${item.id}. ${item.nombre}</strong><br>
        <small>${item.caracteristicas}</small>
        </div>
    `).join('');
}

function mostrarItemOuMensaje(data){
    if(data.mensaje){ resultado.textContent = data.mensaje; return; }
    resultado.innerHTML = `
        <div class="card">
        <strong>${data.id}. ${data.nombre}</strong><br>
        <small>${data.caracteristicas}</small>
        </div>
    `;
}

function mostrarListaOuMensaje(data) {
    if(Array.isArray(data)){
        mostrarLista(data);
    }else if(data.mensaje){
        resultado.textContent = data.mensaje;
    }else{
        resultado.textContent = 'Sin datos.';
    }
}
