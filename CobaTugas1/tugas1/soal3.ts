import * as readline from "readline-sync"; // impor paket untuk membaca input dari terminal secara sinkron

const nim: string = readline.question("Masukkan NIM = "); // tampilkan prompt dan baca NIM dari pengguna

const duadigitTerakhir: number = parseInt(nim.slice(-2)); // ambil 2 karakter terakhir dari NIM lalu ubah jadi angka
const batasakhir: number = duadigitTerakhir + 10; // tentukan batas akhir pencarian bilangan prima

console.log(`\nNIM: ${nim}`); // tampilkan NIM dengan baris kosong di depan
console.log(`Batas akhir pencarian bilangan prima : ${batasakhir}\n`); // tampilkan batas pencarian bilangan prima

function isPrime(num: number): boolean { // fungsi untuk memeriksa apakah sebuah angka adalah prima
    if (num < 2) return false; // angka kurang dari 2 bukan bilangan prima
    for (let i = 2; i <= Math.sqrt(num); i++) { // periksa pembagi dari 2 sampai akar kuadrat num
        if (num % i === 0) return false; // jika num habis dibagi i, maka bukan prima
    }
    return true; // jika tidak ditemukan pembagi, num adalah bilangan prima
}

let bilanganPrima: number[] = []; // buat array kosong untuk menyimpan bilangan prima

for (let i = 1; i <= batasakhir; i++) { // ulangi dari 1 sampai batas akhir
    if (isPrime(i)) { // jika i adalah bilangan prima
        bilanganPrima.push(i); // tambahkan i ke daftar bilangan prima
    }
}
console.log(`Bilangan prima dari 1 hingga ${batasakhir}:`); // tampilkan judul hasil
console.log(bilanganPrima.join(', ')); // tampilkan semua bilangan prima dengan koma pemisah