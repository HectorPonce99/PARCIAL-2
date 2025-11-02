const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function calcularSalario(base, horasExtras, valorHora) {
  let pagoExtra = horasExtras * (valorHora * 1.5);
  return base + pagoExtra;
}

rl.question("Ingrese su salario base: $", (s) => {
  rl.question("Ingrese el numero de horas extras trabajadas: ", (h) => {
    rl.question("Ingrese el valor de una hora normal: $", (v) => {
      let base = parseFloat(s);
      let horasExtras = parseFloat(h);
      let valorHora = parseFloat(v);

      console.log(`El salario total es: $${calcularSalario(base, horasExtras, valorHora).toFixed(2)}`);
      rl.close();
    });
  });
});