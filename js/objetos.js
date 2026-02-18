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
const pista1 = new Pista("Pista 1");
const pista2 = new Pista("Pista 2");
const pista3 = new Pista("Pista 3");
const pista4 = new Pista("Pista 4");
const pista5 = new Pista("Pista 5");
const pista6 = new Pista("Pista 6");

//--- Tablero 2
const pista7 = new Pista("Pista 7");
const pista8 = new Pista("Pista 8");
const pista9 = new Pista("Pista 9");
const pista10 = new Pista("Pista 10");
const pista11 = new Pista("Pista 11");
const pista12 = new Pista("Pista 12");

//--- Tablero 3
const pista13 = new Pista("Pista 13");
const pista14 = new Pista("Pista 14");
const pista15 = new Pista("Pista 15");
const pista16 = new Pista("Pista 16");
const pista17 = new Pista("Pista 17");
const pista18 = new Pista("Pista 18");

//--- Tablero 4
const pista19 = new Pista("Pista 19");
const pista20 = new Pista("Pista 20");
const pista21 = new Pista("Pista 21");
const pista22 = new Pista("Pista 22");
const pista23 = new Pista("Pista 23");
const pista24 = new Pista("Pista 24");

//--- Tablero 5
const pista25 = new Pista("Pista 25");
const pista26 = new Pista("Pista 26");
const pista27 = new Pista("Pista 27");
const pista28 = new Pista("Pista 28");
const pista29 = new Pista("Pista 29");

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
