
function addTwoNumbers(a, b){
  return a + b;
}

function substractTwoNumbers(a, b){
  return a - b;
}

function multiplyTwoNumbers(a, b){
  return a * b;
}

function divideTwoNumbers(a, b){
  if (b===0){
    console.log("Error, no se puede dividir entre 0")
  }
  return a / b;
}

const option = +prompt("Selecciona una opción: \n 1. Sumar \n 2. Restar \n 3. Multiplicar \n 4. Dividir")
switch (option){
  case 1:
    const sum1 = +prompt("Ingresa el primer número");
    const sum2 = +prompt("Ingresa el segundo número");
    console.log(addTwoNumbers(sum1, sum2));
    break;
  case 2:
    const re1 = +prompt("Ingresa el primer número");
    const re2 = +prompt("Ingresa el segundo número");
    console.log(substractTwoNumbers(re1, re2));
    break;
  case 3:
    const mu1 = +prompt("Ingresa el primer número");
    const mu2 = +prompt("Ingresa el segundo número");
    console.log(multiplyTwoNumbers(mu1, mu2));
    break;
  case 4:
    const di1 = +prompt("Ingresa el primer número");
    const di2 = +prompt("Ingresa el segundo número");
    console.log(divideTwoNumbers(di1, di2));
    break;
  default:
    console.log("Opción no valida");
    

}