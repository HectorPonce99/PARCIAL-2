const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function calcularDescuento(precio, porcentaje) {
  let descuento = (precio * porcentaje) / 100;
  return precio - descuento;
}

rl.question("Ingrese el precio del producto: $", (p) => {
  rl.question("Ingrese el porcentaje de descuento: ", (d) => {
    let precio = parseFloat(p);
    let porcentaje = parseFloat(d);

    console.log(`El precio final con descuento es: $${calcularDescuento(precio, porcentaje).toFixed(2)}`);
    rl.close();
  });
});
