import * as readline from "readline-sync"; // import library untuk input dari terminal
const nim = readline.question("Masukkan NIM = "); // baca NIM dari pengguna
const DuaDigitTerakhir = parseInt(nim.slice(-2)); // ambil 2 digit terakhir sebagai nilai awal
const DigitKetigaDibelakang = parseInt(nim[nim.length - 3]); // ambil digit ke-3 dari belakang
const beda = DigitKetigaDibelakang + 1; // beda deret = digit ke-3 dari belakang + 1
console.log(`\nNIM: ${nim}`);
console.log(`Angka Awal : ${DuaDigitTerakhir}`);
console.log(`Beda : ${beda}\n`);
let deret = []; // siapkan array untuk menyimpan deret
for (let i = 0; i < 10; i++) {
    deret.push(DuaDigitTerakhir + i * beda); // hitung tiap angka deret aritmatika
}
console.log("10 angka pertama deret Aritmatika:");
console.log(deret.join(", ")); // tampilkan deret dengan koma pemisah
