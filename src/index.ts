import * as readlineSync from "readline-sync";

// ============================================================
// BAGIAN 1: TIPE DATA, KONSTANTA, DAN DATA AWAL (SEED)
// ============================================================

// Mendefinisikan bentuk (tipe) data untuk satu mahasiswa
interface Mahasiswa {
  nim: string; // NIM unik bertipe string
  nama: string; // Nama mahasiswa bertipe string
  jurusan: string; // Jurusan mahasiswa bertipe string
  nilaiTugas: number; // Nilai tugas bertipe number
  nilaiUTS: number; // Nilai UTS bertipe number
  nilaiUAS: number; // Nilai UAS bertipe number
}

// Konstanta bobot penilaian (const karena nilainya tetap)
const BOBOT_TUGAS: number = 0.3; // Bobot nilai tugas = 30%
const BOBOT_UTS: number = 0.3; // Bobot nilai UTS = 30%
const BOBOT_UAS: number = 0.4; // Bobot nilai UAS = 40%
const NILAI_LULUS: number = 55; // Batas minimal nilai akhir agar dinyatakan lulus

// Array penyimpanan data di memori, sudah diisi 6 data awal (seed)
const daftarMahasiswa: Mahasiswa[] = [
  { nim: "263140707111001", nama: "Rana Curut", jurusan: "Teknik Informatika", nilaiTugas: 80, nilaiUTS: 75, nilaiUAS: 85 },
  { nim: "263140707111002", nama: "Danillo Junio", jurusan: "Sistem Informasi", nilaiTugas: 90, nilaiUTS: 88, nilaiUAS: 92 },
  { nim: "263140707111003", nama: "Nadeen Shakilla", jurusan: "Teknik Informatika", nilaiTugas: 60, nilaiUTS: 55, nilaiUAS: 50 },
  { nim: "263140707111004", nama: "CandraSenna", jurusan: "Manajemen Bisnis", nilaiTugas: 72, nilaiUTS: 68, nilaiUAS: 75 },
  { nim: "263140707111005", nama: "Annisa Hadroh", jurusan: "Sistem Informasi", nilaiTugas: 45, nilaiUTS: 40, nilaiUAS: 38 },
  { nim: "263140707111006", nama: "Bude Gilang", jurusan: "Manajemen Bisnis", nilaiTugas: 85, nilaiUTS: 80, nilaiUAS: 78 },
];

// ============================================================
// BAGIAN 2: FUNGSI BANTU (INPUT, HITUNG, FORMAT)
// ============================================================

// Fungsi (dengan parameter) untuk menampilkan pertanyaan dan mengembalikan jawaban pengguna
function tanya(pertanyaan: string): string {
  // readlineSync.question menunggu pengguna mengetik lalu langsung mengembalikan teksnya
  return readlineSync.question(pertanyaan);
}

// Fungsi arrow untuk memformat angka menjadi 2 angka di belakang koma
const formatNilai = (n: number): string => n.toFixed(2);

// Fungsi untuk menghitung nilai akhir (mengembalikan hasil hitung bertipe number)
function hitungNilaiAkhir(m: Mahasiswa): number {
  let akhir: number = 0; // Variabel penampung hasil, nilainya akan berubah (let)
  akhir += m.nilaiTugas * BOBOT_TUGAS; // Compound += : tambahkan bobot nilai tugas
  akhir += m.nilaiUTS * BOBOT_UTS; // Tambahkan bobot nilai UTS
  akhir += m.nilaiUAS * BOBOT_UAS; // Tambahkan bobot nilai UAS
  return akhir; // Kembalikan nilai akhir
}

// Fungsi untuk menghitung persentase (memakai compound *= dan /=)
function hitungPersentase(nilai: number, maksimal: number): number {
  let persen: number = nilai; // Mulai dari nilai awal
  persen *= 100; // Compound *= : kalikan 100
  persen /= maksimal; // Compound /= : bagi dengan nilai maksimal
  return persen; // Kembalikan hasil persentase
}

// Fungsi untuk menentukan grade huruf dari nilai akhir (satu rantai if/else dihitung 1)
function tentukanGrade(nilai: number): string {
  if (nilai >= 85) {
    return "A"; // Nilai 85 ke atas = A
  } else if (nilai >= 70) {
    return "B"; // Nilai 70 sampai di bawah 85 = B
  } else if (nilai >= 55) {
    return "C"; // Nilai 55 sampai di bawah 70 = C
  } else if (nilai >= 40) {
    return "D"; // Nilai 40 sampai di bawah 55 = D
  } else {
    return "E"; // Di bawah 40 = E
  }
}