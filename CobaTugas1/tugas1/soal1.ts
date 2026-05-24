
  import * as readlineSync from 'readline-sync'; // import library untuk membaca input dari pengguna

const nim: string = readlineSync.question('Masukkan NIM = '); // minta input NIM dari pengguna dan simpan sebagai string
const lastDigit: number = parseInt(nim[nim.length - 1]); // ambil karakter terakhir dari NIM lalu ubah jadi angka

console.log(`\nNIM: ${nim}`); // tampilkan NIM yang dimasukkan
console.log(`Tinggi segitiga: ${lastDigit}\n`); // tampilkan tinggi segitiga berdasarkan digit terakhir NIM

for (let i = 1; i <= lastDigit; i++) { // ulangi dari 1 sampai digit terakhir NIM
    let baris: string = ''; // siapkan string kosong untuk baris saat ini
    for (let j = 1; j <= i; j++) { // ulangi angka dari 1 sampai i
        baris += j + ' '; // tambahkan angka ke string baris dengan spasi
    }
    console.log(baris.trim()); // tampilkan baris dan hapus spasi ekstra di akhir
}
