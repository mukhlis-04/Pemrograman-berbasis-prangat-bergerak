import * as readline from "readline-sync"; // import library untuk input dari terminal
const nim = readline.question("Masukkan NIM = ");
const duadigitTerakhir = parseInt(nim.slice(-2));
const batasakhir = duadigitTerakhir + 10;
console.log(`\nNIM: ${nim}`);
console.log(`Batas akhir pencarian bilangan prima : ${batasakhir}\n`);
function isPrime(num) {
    if (num < 2)
        return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0)
            return false;
    }
    return true;
}
let bilanganPrima = [];
for (let i = 1; i <= batasakhir; i++) {
    if (isPrime(i)) {
        bilanganPrima.push(i);
    }
}
console.log(`Bilangan prima dari 1 hingga ${batasakhir}:`);
console.log(bilanganPrima.join(', '));
