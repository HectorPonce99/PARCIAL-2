const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


function ordenarTexto(texto) {
  return texto.split("").sort().join("");
}

rl.question("Ingrese una palabra o frase: ", (cadena) => {
  console.log("Texto ordenado alfabeticamente:", ordenarTexto(cadena));
  rl.close();
});