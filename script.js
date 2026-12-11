
const URL_API = "https://dragonball-api.com/api/characters?page=1&limit=100";

const contenedor = document.getElementById("contenedor-tarjetas");
const estado = document.getElementById("estado");


function escaparHTML(texto) {
  return String(texto ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function crearTarjeta(personaje) {
  const nombre = escaparHTML(personaje.name);
  const raza = escaparHTML(personaje.race || "Desconocida");
  const genero = escaparHTML(personaje.gender || "Desconocido");
  const kiBase = escaparHTML(personaje.ki || "0");
  const kiTotal = escaparHTML(personaje.maxKi || "0");
  const afiliacion = escaparHTML(personaje.affiliation || "Sin afiliación");
  const imagen = escaparHTML(personaje.image);

  return `
    <div class="col">
      <article class="tarjeta-personaje">
        <div class="tarjeta-imagen">
          <img src="${imagen}" alt="Imagen de ${nombre}" loading="lazy">
        </div>
        <div class="tarjeta-info">
          <h2>${nombre}</h2>
          <p class="raza-genero">${raza} - ${genero}</p>
          <div class="dato">
            <span class="dato-etiqueta">Ki Base:</span>
            <span class="dato-valor">${kiBase}</span>
          </div>
          <div class="dato">
            <span class="dato-etiqueta">Ki Total:</span>
            <span class="dato-valor">${kiTotal}</span>
          </div>
          <div class="dato">
            <span class="dato-etiqueta">Afiliación:</span>
            <span class="dato-valor">${afiliacion}</span>
          </div>
        </div>
      </article>
    </div>
  `;
}


function mostrarPersonajes(personajes) {
  let html = "";
  personajes.forEach(function (personaje) {
    html += crearTarjeta(personaje);
  });
  contenedor.innerHTML = html;
}


async function cargarPersonajes() {
  try {
    const respuesta = await fetch(URL_API, { method: "GET" });

    if (!respuesta.ok) {
      throw new Error("Error HTTP " + respuesta.status);
    }

    const datos = await respuesta.json();


    const personajes = Array.isArray(datos) ? datos : datos.items;

    if (!personajes || personajes.length === 0) {
      estado.textContent = "No se encontraron personajes.";
      return;
    }

    estado.style.display = "none";
    mostrarPersonajes(personajes);
    console.log(`Se cargaron ${personajes.length} personajes.`);
  } catch (error) {
    console.error("No se pudo cargar la API:", error);
    estado.textContent = "No se pudieron cargar los personajes. Revisa tu conexión e inténtalo de nuevo.";
    estado.classList.add("error");
  }
}

cargarPersonajes();
