const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function sumarPrecios(p1, p2, p3) {
  return p1 + p2 + p3;
}

let precios = [];

function preguntarPrecio(num) {
  return new Promise((resolve) => {
    rl.question(`Ingrese el precio del producto ${num}: $`, (valor) => {
      precios.push(parseFloat(valor));
      resolve();
    });
  });
}

(async () => {
  await preguntarPrecio(1);
  await preguntarPrecio(2);
  await preguntarPrecio(3);

  console.log(`Suma total: $${sumarPrecios(precios[0], precios[1], precios[2]).toFixed(2)}`);
  rl.close();
})();