//Instrucciones
class Instruccion {
  constructor(img, text, left, rigth) {
    this.img = img;
    this.text = text;
    this.left = left;
    this.rigth = rigth;
  }
}

const inst1 = new Instruccion(
  '<img src="img/GirarCel.gif" class="img gif" />',
  "Si juegas desde tu celular, te recomendamos girar la pantalla tener una experiencia completa del juego."
);
const inst2 = new Instruccion(
  '<img src="img/logo-juego.png" class="img" />',
  "¡Bienvenidos al Caza Riesgos"
);
const inst3 = new Instruccion(
  '<img src="img/inst-1.png" class="img" />',
  "Una vez inicies el juego, fíjate en la pista en la esquina superior derecha y busca en el mapa"
);
const inst4 = new Instruccion(
  '<img src="img/inst-2.png" class="img" />',
  "Al dar click en el lugar correcto, una nueva pista aparecerá y el juego continuará hasta que llegues al tablero final"
);

//Pistas
class Pista {
  constructor(text) {
    this.text = text;
  }
}

// -- AQUI SE AGREGAN LAS PISTAS CORRESPONDIENTES A CADA TABLERO -- //

//--- Tablero 1
const pista1 = new Pista("Encuentra al hombre paseando a su perro");
const pista2 = new Pista("Encuentra a la pareja bailando");
const pista3 = new Pista("Encuentra al hombre limpiando nieve");
const pista4 = new Pista("Encuentra la pareja esquiando en la calle");
const pista5 = new Pista("Encuentra la familia armando un mueñeco de nieve");

//--- Tablero 2
const pista6 = new Pista("Encuentra a la momia");
const pista7 = new Pista("Encuentra a la pareja de fantasmas");
const pista8 = new Pista("Encuentra al fantasma con cabeza de calabaza");
const pista9 = new Pista("Encuentra la bruja repartiendo calabazas");
const pista10 = new Pista("Encuentra la madre disfrazada con su hija pequeña");

//--- Tablero 3
const pista11 = new Pista("Encuentra a la pareja trotando");
const pista12 = new Pista("Encuentra la familia patinando");
const pista13 = new Pista("Encuentra la madre saltando lazo con su hija");
const pista14 = new Pista("Encuentra niño montando bicicleta");
const pista15 = new Pista("Encuentra hombre haciendo dominadas");

//--- Tablero 4
const pista16 = new Pista("Encuentra al trabajador construyendo un muro");
const pista17 = new Pista("Encuentra al hombre cargando tablas el solo");
const pista18 = new Pista("Encuentra al arquitecto");
const pista19 = new Pista("Encuentra al constructor llevando una carretilla");
const pista20 = new Pista("Encuentra los dos trabajadores que no estan haciendo nada");

//--- Tablero 5
const pista21 = new Pista("Encuentra al trabajador disfrutando su hora de descanso");
const pista22 = new Pista("Encuentra al trabajador en silla de ruedas");
const pista23 = new Pista("Encuentra a la capacitadora");
const pista24 = new Pista("Encuentra al estresado");
const pista25 = new Pista("Encuentra al hombre con el maletin");

//Modales
class Modal {
  constructor(text) {
    this.text = text;
  }
}

const toTablero2 = new Modal("Lo lograste");
const toTablero3 = new Modal("¡lo hiciste de nuevo!");
const toTablero4 = new Modal("¡Eres increible!, continuemos");
const toTablero5 = new Modal("¡Vamos!, una última vez");
