import * as readline from "readline-sync"; // impor paket untuk membaca input dari terminal secara sinkron

const nim: string = readline.question("Masukkan NIM = "); // tampilkan prompt dan baca NIM dari pengguna
const DuaDigitTerakhir: number = parseInt(nim.slice(-2)); // ambil 2 karakter terakhir dari NIM lalu ubah jadi angka
const DigitKetigaDibelakang: number = parseInt(nim[nim.length - 3]); // ambil karakter ketiga dari belakang lalu ubah jadi angka
const beda: number = DigitKetigaDibelakang + 1; // hitung beda deret aritmatika dari digit ketiga + 1

console.log(`\nNIM: ${nim}`); // tampilkan NIM dengan baris kosong di depan
console.log(`Angka Awal : ${DuaDigitTerakhir}`); // tampilkan suku awal deret
console.log(`Beda : ${beda}\n`); // tampilkan beda deret dengan baris kosong setelahnya

let deret: number[] = []; // buat array kosong untuk menyimpan 10 angka deret
for (let i = 0; i < 10; i++) { // ulangi 10 kali untuk membuat 10 suku
    deret.push(DuaDigitTerakhir + i * beda); // hitung dan tambahkan suku deret aritmatika ke array
}

console.log("10 angka pertama deret Aritmatika:"); // tampilkan teks header
console.log(deret.join(", ")); // gabungkan angka deret jadi string dengan koma pemisah lalu tampilkan
 