const componente = document.getElementById("componente");
const boton = document.getElementById("addBtn");



    const nuevoBoton = document.createElement("button");
    nuevoBoton.classList.add("boton");
    nuevoBoton.textContent = "CLICK";

    const nuevoComponente = document.createElement("div");
    nuevoComponente.classList.add("tarjeta");

    nuevoComponente.innerHTML = `
        <h3>Componente Editado</h3>
        <p>Este es el nuevo contenido del componente.</p>
    `;

    nuevoComponente.appendChild(nuevoBoton);
    componente.appendChild(nuevoComponente);
