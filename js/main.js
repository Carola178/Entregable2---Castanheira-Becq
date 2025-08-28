
let personasSanas = JSON.parse(localStorage.getItem("personasSanas")) || [];
let personasMedias = JSON.parse(localStorage.getItem("personasMedias")) || [];
let personasNoSanas = JSON.parse(localStorage.getItem("personasNoSanas")) || [];


const form = document.getElementById("encuestaForm");
const resultadosDiv = document.getElementById("resultados");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = form.nombre.value.trim();
    const edad = Number(form.edad.value);
    const ejercicio = Number(form.ejercicio.value);
    const suenio = Number(form.suenio.value);
    const agua = Number(form.agua.value);
    const pantallas = Number(form.pantallas.value);
    const fuma = form.fuma.value;
    const alcohol = form.alcohol.value;
    const frutas = Number(form.frutas.value);

    if (!nombre) {
    alert("El nombre es obligatorio");
    return;
    }

    let puntaje = 0;


    if (ejercicio >= 3) puntaje += 2; else puntaje -= 2;
    if (suenio >= 8) puntaje += 2; else puntaje -= 2;
    if (agua >= 2) puntaje += 2; else puntaje -= 2;
    if (pantallas <= 3) puntaje += 2; else puntaje -= 2;
    if (fuma === "no") puntaje += 2; else puntaje -= 2;
    if (alcohol === "no") puntaje += 2; else puntaje -= 2;
    if (frutas >= 2) puntaje += 2; else puntaje -= 2;


    if (puntaje >= 8) {
    personasSanas.push(nombre);
    } else if (puntaje >= 4) {
    personasMedias.push(nombre);
    } else {
    personasNoSanas.push(nombre);
}


    localStorage.setItem("personasSanas", JSON.stringify(personasSanas));
    localStorage.setItem("personasMedias", JSON.stringify(personasMedias));
    localStorage.setItem("personasNoSanas", JSON.stringify(personasNoSanas));

    mostrarResultados();
    form.reset();
});


function mostrarResultados() {
    let total = personasSanas.length + personasMedias.length + personasNoSanas.length;

    resultadosDiv.innerHTML = `
    <h3>Resultados de la encuesta</h3>
    <p><strong>Sanas (${personasSanas.length})</strong>: ${personasSanas.join(", ")}</p>
    <p><strong>Medio sanas (${personasMedias.length})</strong>: ${personasMedias.join(", ")}</p>
    <p><strong>No sanas (${personasNoSanas.length})</strong>: ${personasNoSanas.join(", ")}</p>
    <h4>Porcentajes</h4>
    ${ total > 0 ? `
      <p>Sanas: ${(personasSanas.length / total * 100).toFixed(2)}%</p>
      <p>Medio sanas: ${(personasMedias.length / total * 100).toFixed(2)}%</p>
      <p>No sanas: ${(personasNoSanas.length / total * 100).toFixed(2)}%</p>
    ` : "<p>No hay datos cargados aún</p>" }
    `;
}

mostrarResultados();
