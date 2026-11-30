// Mengimpor paket readline-sync untuk membaca input dari terminal secara langsung (synchronous)
import * as readlineSync from "readline-sync";
// Mengimpor modul fs (bawaan Node.js) untuk membaca dan menulis file
import * as fs from "fs";
 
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
 
// Nama file tempat data disimpan (dibuat otomatis di folder tempat program dijalankan)
const FILE_DATA: string = "data-mahasiswa.json";
 
// Data awal (seed), hanya dipakai kalau file data belum ada
const dataAwal: Mahasiswa[] = [
  { nim: "263140707111001", nama: "Budi Santoso", jurusan: "Teknik Informatika", nilaiTugas: 80, nilaiUTS: 75, nilaiUAS: 85 },
  { nim: "263140707111002", nama: "Siti Aminah", jurusan: "Sistem Informasi", nilaiTugas: 90, nilaiUTS: 88, nilaiUAS: 92 },
  { nim: "263140707111003", nama: "Andi Wijaya", jurusan: "Teknik Informatika", nilaiTugas: 60, nilaiUTS: 55, nilaiUAS: 50 },
  { nim: "263140707111004", nama: "Dewi Lestari", jurusan: "Manajemen Bisnis", nilaiTugas: 72, nilaiUTS: 68, nilaiUAS: 75 },
  { nim: "263140707111005", nama: "Rizky Pratama", jurusan: "Sistem Informasi", nilaiTugas: 45, nilaiUTS: 40, nilaiUAS: 38 },
  { nim: "263140707111006", nama: "Nadia Putri", jurusan: "Manajemen Bisnis", nilaiTugas: 85, nilaiUTS: 80, nilaiUAS: 78 },
];
 
// Fungsi untuk membaca data dari file; jika file belum ada atau rusak, pakai data awal
function muatData(): Mahasiswa[] {
  // Cek apakah file data sudah ada
  if (fs.existsSync(FILE_DATA)) {
    try {
      // Baca isi file sebagai teks, lalu ubah menjadi array objek
      const isi: string = fs.readFileSync(FILE_DATA, "utf-8");
      return JSON.parse(isi) as Mahasiswa[];
    } catch (error) {
      // Jika file rusak (bukan JSON valid), beri peringatan dan pakai data awal
      console.log("File data rusak, memakai data awal.");
    }
  }
  // Salin data awal agar array aslinya tidak ikut berubah
  return [...dataAwal];
}
 
// Array penyimpanan data di memori, diisi dari file (atau data awal)
const daftarMahasiswa: Mahasiswa[] = muatData();
 
// Fungsi untuk menulis seluruh isi array ke file JSON
function simpanData(): void {
  try {
    // JSON.stringify mengubah array menjadi teks; angka 2 membuat hasilnya rapi (indentasi)
    fs.writeFileSync(FILE_DATA, JSON.stringify(daftarMahasiswa, null, 2), "utf-8");
  } catch (error) {
    // Jika gagal menulis file (misal folder tidak bisa ditulis), beri tahu pengguna
    console.log("Peringatan: data gagal disimpan ke file.");
  }
}
 
