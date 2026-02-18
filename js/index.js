const logoBox = document.querySelector(".container-menu");
const logo = document.querySelector(".logo-juego");
const iniciar = document.querySelector(".inicio");
const instBox = document.querySelector(".cont-instrucciones");
const imgInst = document.querySelector(".img-inst");
const textInst = document.querySelector(".text-inst");
const leftArrow = document.querySelector(".left");
const rigthArrow = document.querySelector(".rigth");

let conteo = 1;

//funciones
function abrirInstrucciones() {
  instBox.style.transform = "translateX(0rem)";
  imgInst.innerHTML = inst1.img;
  textInst.innerHTML = `<p>${inst1.text}</p>`;
}

function pasarSiguiente(inst) {
  instBox.style.transform = "translateX(-200rem)";
  instBox.style.visibility = "hidden";
  instBox.style.opacity = "0";
  setTimeout(() => {
    instBox.style.trasition = "all 0.1s ease";
    instBox.style.transform = "translateX(400rem)";
  }, 500);
  setTimeout(() => {
    instBox.style.visibility = "visible";
    instBox.style.opacity = "1";
    imgInst.innerHTML = inst.img;
    textInst.innerHTML = `<p>${inst.text}</p>`;
  }, 750);
  setTimeout(() => {
    instBox.style.transform = "translateX(0rem)";
  }, 900);
}

function pasarAnterior(inst) {
  instBox.style.transform = "translateX(200rem)";
  instBox.style.visibility = "hidden";
  instBox.style.opacity = "0";
  setTimeout(() => {
    instBox.style.trasition = "all 0.1s ease";
    instBox.style.transform = "translateX(-400rem)";
  }, 500);
  setTimeout(() => {
    instBox.style.visibility = "visible";
    instBox.style.opacity = "1";
    imgInst.innerHTML = inst.img;
    textInst.innerHTML = `<p>${inst.text}</p>`;
  }, 750);
  setTimeout(() => {
    instBox.style.transform = "translateX(0rem)";
  }, 900);
}

// // delay inicio
// // function iniciarJuego() {
// //   logoBox.style.transform = "translateY(0rem)";
// //   setTimeout(() => {
// //     logo.style.transform = "translateY(-3rem)";
// //     iniciar.style.transform = "scale(1) translateY(15rem)";
// //     iniciar.style.opacity = "1";
// //   }, 1300);
// // }

// //inicio
// iniciarJuego();

iniciar.addEventListener("click", () => {
  setTimeout(() => {
    logoBox.style.animation = "logo-out forwards 1s ease-out";
  }, 200);
  setTimeout(() => {
    abrirInstrucciones();
  }, 500);
});

//navegar en el menú

rigthArrow.addEventListener("click", () => {
  conteo++;
  if (conteo == 2) {
    pasarSiguiente(inst2);
    leftArrow.innerHTML = '<i class="fa-solid fa-arrow-left"></i>';
  } else if (conteo == 3) {
    pasarSiguiente(inst3);
  } else if (conteo == 4) {
    pasarSiguiente(inst4);
    rigthArrow.innerHTML = '<i class="fa-solid fa-check"></i>';
  } else if (conteo >= 5) {
    window.location.assign("./menu-juegos.html");
  }

  console.log(conteo);
});

leftArrow.addEventListener("click", () => {
  conteo--;
  if (conteo == 3) {
    pasarAnterior(inst3);
    rigthArrow.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';
  } else if (conteo == 2) {
    pasarAnterior(inst2);
  } else if (conteo == 1) {
    pasarAnterior(inst1);
    leftArrow.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  } else if (conteo == 0) {
    instBox.style.transform = "translateX(200rem)";
    setTimeout(() => {
      logoBox.style.animation = "inicio-delay forwards 1s ease-out";
    }, 200);
  }
  console.log(conteo);
  return (conteo = 1);
});
