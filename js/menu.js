// variables
const opcion1 = document.getElementById("opcion1");
const opcion2 = document.getElementById("opcion2");
const opcion3 = document.getElementById("opcion3");
const btnIniciar = document.getElementById("iniciar-juego");
const btnBack = document.getElementById("back-home");
const logoMenu = document.querySelector(".logo-juego-menu");
const menuBox = document.querySelector(".container-menu");

let textoRespuesta = document.getElementById("texto-seleccionado");

function iniciarMenu() {
  setTimeout(() => {
    btnBack.style.transform = "translateY(0rem)";
    logoMenu.style.transform = "translateY(0rem)";
  }, 1000);
  setTimeout(() => {
    menuBox.style.transform = "scale(1)";
  }, 1500);
}

function volverHome() {
  btnBack.style.transform = "translateY(-10rem)";
  logoMenu.style.transform = "translateY(-10rem)";
  menuBox.style.transform = "scale(0)";
  setTimeout(() => {
    window.location.assign("./index.html");
  }, 1000);
}

// seleccionar tablero
function seleccionarTablero() {
  switch (true) {
    case opcion1.checked:
      window.location.assign("./game.html");
      break;
    case opcion2.checked:
      window.location.assign("./game2.html");
      break;
    case opcion3.checked:
      window.location.assign("./game3.html");
      break;
    default:
      textoRespuesta.innerHTML = "Primero escoje un Tablero";
      break;
  }
}

// Eventos Menu

btnIniciar.addEventListener("click", seleccionarTablero);
btnBack.addEventListener("click", volverHome);

//Iniciar
iniciarMenu();
