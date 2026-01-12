const preguntas = [
  { texto: "¿Cuánto es 9 × 7?", opciones: { A:"56", B:"63", C:"64", D:"72" }, correcta: "B" },
  { texto: "¿Quién escribió Don Quijote de la Mancha?", opciones: { A:"Sor Juana", B:"Lope de Vega", C:"Miguel de Cervantes", D:"García Márquez" }, correcta: "C" }
];

let indice = 0;
let puntos = 0;
let respondida = false;
let tiempo = 300; // 5 minutos
let temporizadorInterval;

const contadorElem = document.getElementById("contador");
const temporizadorElem = document.getElementById("temporizador");
const preguntaElem = document.getElementById("pregunta");
const opcionesElem = document.getElementById("opciones");
const resultadoElem = document.getElementById("resultado");
const siguienteBtn = document.getElementById("siguiente");

function mostrarPregunta() {
  respondida = false;
  contadorElem.innerText = Pregunta ${indice+1} de ${preguntas.length};
  preguntaElem.innerText = preguntas[indice].texto;

  let htmlOpciones = "";
  for (let letra in preguntas[indice].opciones) {
    htmlOpciones += <button onclick="responder('${letra}')">${letra}) ${preguntas[indice].opciones[letra]}</button>;
  }
  opcionesElem.innerHTML = htmlOpciones;
  resultadoElem.innerText = "";
}

function responder(opcion) {
  if(respondida) return;
  respondida = true;

  if(opcion === preguntas[indice].correcta){
    puntos++;
    resultadoElem.innerText = "Correcto ✅";
    resultadoElem.className = "correcto";
  } else {
    resultadoElem.innerText = Incorrecto ❌ (Respuesta correcta: ${preguntas[indice].correcta});
    resultadoElem.className = "incorrecto";
  }
}

siguienteBtn.addEventListener("click", () => {
  if(!respondida){
    alert("Responde primero la pregunta");
    return;
  }
  indice++;
  if(indice < preguntas.length){
    mostrarPregunta();
  } else {
    finalizarExamen();
  }
});

function iniciarTemporizador() {
  temporizadorInterval = setInterval(() => {
    let min = Math.floor(tiempo/60);
    let seg = tiempo % 60;
    temporizadorElem.innerText = Tiempo restante: ${min}:${seg < 10 ? '0'+seg : seg};
    tiempo--;
    if(tiempo < 0){
      clearInterval(temporizadorInterval);
      alert("Se terminó el tiempo");
      finalizarExamen();
    }
  }, 1000);
}

function finalizarExamen(){
  clearInterval(temporizadorInterval);
  document.body.innerHTML = `<div style="text-align:center;margin-top:50px;">
      <h2>Examen terminado</h2>
      <p>Puntaje: ${puntos} de ${preguntas.length}</p>
    </div>`;
}

// Inicialización
mostrarPregunta();
iniciarTemporizador();