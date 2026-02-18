//Luxon
const DateTime = luxon.DateTime;
const comienzo = DateTime.now();

//funciones
function iniciarJuego(tablero, pista) {
  cajaPistas.innerHTML = `<h2>Pista</h2>` + `<p>${pista.text}</p>`;
  setTimeout(() => {
    tablero.style.transform = "translateX(0rem)";
  }, 500);
  setTimeout(() => {
    cajaPistas.style.transform = "scale(1)";
  }, 1500);
}

function renovarPista(clue, acierto) {
  setTimeout(() => {
    cajaPistas.style.transform = "scale(0)";
  }, 100);
  setTimeout(() => {
    cajaPistas.innerHTML = `<h2>Pista</h2>` + `<p>${clue.text}</p>`;
  }, 400);
  setTimeout(() => {
    cajaPistas.style.transform = "scale(1)";
    acierto.style.visibility = "visible";
  }, 600);
}

function nuevoMapa(mapa, mapa2) {
  mapa.style.transform = "translateX(-200rem)";
  modal.style.transform = "scale(0)";
  mapa2.style.transform = "translateX(0rem)";
  setTimeout(() => {
    cajaPistas.style.transform = "scale(1)";
  }, 1500);
}

function abrirModal1(e) {
  setTimeout(() => {
    modal.innerHTML =
      `<p>${e.text}</p>` +
      `<button class="next" onclick="cambiarTablero(tablero1, tablero2, pista7)">siguiente mapa</button>`;
    modal.style.transform = "scale(1)";
  }, 300);
}

function abrirModal2(e) {
  setTimeout(() => {
    modal.innerHTML =
      `<p>${e.text}</p>` +
      `<button class="next" onclick="cambiarTablero(tablero2, tablero3, pista13)">siguiente mapa</button>`;
    modal.style.transform = "scale(1)";
  }, 300);
}

function abrirModal3(e) {
  setTimeout(() => {
    modal.innerHTML =
      `<p>${e.text}</p>` +
      `<button class="next" onclick="cambiarTablero(tablero3, tablero4, pista19)">siguiente mapa</button>`;
    modal.style.transform = "scale(1)";
  }, 300);
}

function abrirModal4(e) {
  setTimeout(() => {
    modal.innerHTML =
      `<p>${e.text}</p>` +
      `<button class="next" onclick="cambiarTablero(tablero4, tablero5, pista25)">siguiente mapa</button>`;
    modal.style.transform = "scale(1)";
  }, 300);
}

function abrirModalFinal() {
  const fin = DateTime.now();
  const Interval = luxon.Interval;
  // const tiempoParaJugar = Interval.fromDateTimes(comienzo, fin);

  setTimeout(() => {
    modal.innerHTML =
      `<p class="emoji">🎊🥳🎊</p>` +
      `<p >Lo lograste</p>` +
      // `<p>Tardaste ${tiempoParaJugar.length(
      //   "minutes"
      // )} minutos en completar el juego</p>` +
      '<button class="next" onclick="finalizarJuego()">Finalizar</button>';
    modal.style.transform = "scale(1)";
  }, 300);
}

function cambiarTablero(mapa1, mapa2, pista) {
  modal.style.transform = "scale(0)";
  setTimeout(() => {
    mapa1.style.transform = "translateX(-200rem)";
  }, 500);
  setTimeout(() => {
    mapa2.style.transform = "translateX(0rem)";
  }, 700);
  setTimeout(() => {
    cajaPistas.innerHTML = `<h2>Pista</h2>` + `<p>${pista.text}</p>`;
    cajaPistas.style.transform = "scale(1)";
  }, 2000);
  return;
}

function finalizarJuego() {
  setTimeout(() => {
    modal.style.transform = "scale(0)";
  }, 300);
  setTimeout(() => {
    operacionVia.style.transform = "TranslateX(-200rem)";
  }, 600);
  setTimeout(() => {
    logo.style.transform = "translateY(-150rem)";
  }, 900);
  setTimeout(() => {
    logo.style.transform = "translateY(-50rem)";
  }, 1200);
  setTimeout(() => {
    window.location.assign("./menu-juegos.html");
  }, 1300);
}
