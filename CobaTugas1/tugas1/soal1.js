import * as readlineSync from 'readline-sync';
const nim = readlineSync.question('Masukkan NIM = ');
const lastDigit = parseInt(nim[nim.length - 1]);
console.log(`\nNIM: ${nim}`);
console.log(`Tinggi segitiga: ${lastDigit}\n`);
for (let i = 1; i <= lastDigit; i++) {
    let baris = '';
    for (let j = 1; j <= i; j++) {
        baris += j + ' ';
    }
    console.log(baris.trim());
}
