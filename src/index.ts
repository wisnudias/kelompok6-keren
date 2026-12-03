// Mengimpor paket readline-sync untuk membaca input dari terminal secara langsung (synchronous)
import * as readlineSync from "readline-sync";
// Mengimpor modul fs (bawaan Node.js) untuk membaca dan menulis file
import * as fs from "fs";
 
// ============================================================
// BAGIAN 1: TIPE DATA, KONSTANTA, DAN DATA AWAL (SEED)   (DIAS)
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
  { nim: "001", nama: "Salsa Nabila", jurusan: "Teknik Sipil", nilaiTugas: 80, nilaiUTS: 75, nilaiUAS: 85 },
  { nim: "002", nama: "Danilo Junio", jurusan: "Desain Grafis", nilaiTugas: 90, nilaiUTS: 88, nilaiUAS: 92 },
  { nim: "003", nama: "Fachry Zaenal", jurusan: "Teknik Informatika", nilaiTugas: 60, nilaiUTS: 55, nilaiUAS: 50 },
  { nim: "004", nama: "Gilang Dwi", jurusan: "Farmasi", nilaiTugas: 72, nilaiUTS: 68, nilaiUAS: 75 },
  { nim: "005", nama: "Nadeen Shakila", jurusan: "Manajemen", nilaiTugas: 45, nilaiUTS: 40, nilaiUAS: 38 },
  { nim: "006", nama: "Arvin Hizkia", jurusan: "Manajemen Bisnis", nilaiTugas: 85, nilaiUTS: 80, nilaiUAS: 78 },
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
 
// ============================================================
// BAGIAN 2: FUNGSI BANTU (INPUT, HITUNG, FORMAT)  (DIAS)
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
 
// Fungsi yang memberi keterangan grade menggunakan switch (4 case + default)
function deskripsiGrade(grade: string): string {
  switch (grade) {
    case "A":
      return "Sangat Baik"; // Keterangan untuk grade A
    case "B":
      return "Baik"; // Keterangan untuk grade B
    case "C":
      return "Cukup"; // Keterangan untuk grade C
    case "D":
      return "Kurang"; // Keterangan untuk grade D
    default:
      return "Sangat Kurang"; // Selain itu (grade E)
  }
}
 
// Fungsi untuk membuat garis pemisah dengan perulangan for biasa
function buatGaris(panjang: number): string {
  let garis: string = ""; // Penampung teks garis
  // Perulangan for: ulangi sebanyak 'panjang' kali
  for (let i = 0; i < panjang; i++) {
    garis += "="; // Tambahkan satu karakter "=" tiap putaran
  }
  return garis; // Kembalikan garis yang sudah jadi
}
 
// Fungsi untuk meminta teks yang hanya boleh berisi huruf (perulangan while)
function inputTeks(label: string): string {
  let teks: string = ""; // Penampung jawaban pengguna
  let valid: boolean = false; // Penanda apakah jawaban sudah valid
  // Ulangi terus selama jawaban belum valid
  while (!valid) {
    teks = tanya(`${label}: `).trim(); // Baca jawaban dan buang spasi di tepi
    if (teks === "") {
      console.log(`${label} tidak boleh kosong.`);
    } else if (!/^[A-Za-z][A-Za-z .'-]*$/.test(teks)) {
      // Harus diawali huruf, isinya huruf, spasi, titik, apostrof, atau strip
      console.log(`${label} hanya boleh berisi huruf, tidak boleh angka.`);
    } else {
      valid = true; // Semua aturan terpenuhi
    }
  }
  return teks; // Kembalikan jawaban yang valid
}
 
// Fungsi untuk meminta nilai 0-100 yang valid (perulangan do...while)
function inputNilai(label: string): number {
  let nilai: number = 0; // Penampung angka yang diketik
  let valid: boolean = false; // Penanda apakah input sudah valid
  do {
    const teks: string = tanya(`${label} (0-100): `).trim(); // Baca jawaban
    nilai = Number(teks); // Ubah teks menjadi angka
    // Valid jika berupa angka biasa (tanpa huruf/simbol) dan berada di rentang 0 sampai 100
    valid = /^\d+(\.\d+)?$/.test(teks) && nilai >= 0 && nilai <= 100;
    // Jika tidak valid, beri pesan dan ulangi
    if (!valid) {
      console.log("Nilai tidak valid! Masukkan angka 0 sampai 100.");
    }
  } while (!valid);
  return nilai; // Kembalikan nilai valid
}
 
// Fungsi untuk meminta NIM baru: tidak kosong, hanya angka, dan belum dipakai
function inputNimBaru(): string {
  let nim: string = ""; // Penampung NIM yang diketik
  let valid: boolean = false; // Penanda apakah NIM sudah valid
  while (!valid) {
    nim = tanya("NIM (angka): ").trim(); // Baca NIM dari pengguna
    // Satu rantai if/else untuk memeriksa tiga aturan validasi
    if (nim === "") {
      console.log("NIM tidak boleh kosong."); // Aturan 1: tidak boleh kosong
    } else if (!/^\d+$/.test(nim)) {
      console.log("NIM harus berupa angka saja."); // Aturan 2: hanya digit
    } else if (daftarMahasiswa.find((m) => m.nim === nim) !== undefined) {
      console.log("NIM sudah dipakai, gunakan NIM lain."); // Aturan 3: harus unik
    } else {
      valid = true; // Semua aturan terpenuhi
    }
  }
  return nim; // Kembalikan NIM yang valid
}

// ============================================================
// BAGIAN 3: CREATE (TAMBAH DATA) (Dias)
// ============================================================
 
// Fungsi untuk menambah data mahasiswa baru (tanpa return / void)
function tambahMahasiswa(): void {
  console.log("\n--- Tambah Mahasiswa ---");
  const nim: string = inputNimBaru(); // Minta NIM yang unik dan valid
  const nama: string = inputTeks("Nama"); // Minta nama (tidak boleh kosong)
  const jurusan: string = inputTeks("Jurusan"); // Minta jurusan (tidak boleh kosong)
  const nilaiTugas: number = inputNilai("Nilai Tugas"); // Minta nilai tugas
  const nilaiUTS: number = inputNilai("Nilai UTS"); // Minta nilai UTS
  const nilaiUAS: number = inputNilai("Nilai UAS"); // Minta nilai UAS
  // Menambahkan data baru ke akhir array dengan push
  daftarMahasiswa.push({ nim, nama, jurusan, nilaiTugas, nilaiUTS, nilaiUAS });
  simpanData(); // Simpan perubahan ke file agar tidak hilang
  console.log("Data berhasil ditambahkan.");
}
 
// ============================================================
// BAGIAN 4: READ (TAMPIL DATA) (Rana) 
// ============================================================
 
// Fungsi tanpa parameter untuk mencetak judul kolom tabel
function cetakHeader(): void {
  console.log(buatGaris(86)); // Garis atas tabel
  // Judul kolom, dirapikan dengan padEnd agar sejajar
  console.log("No".padEnd(4) + "NIM".padEnd(17) + "Nama".padEnd(18) + "Jurusan".padEnd(20) + "T/UTS/UAS".padEnd(14) + "Akhir".padEnd(8) + "Grade");
  console.log(buatGaris(86)); // Garis bawah judul
}
 
// Fungsi untuk mencetak satu baris data mahasiswa
function cetakBaris(m: Mahasiswa, no: number): void {
  const akhir: number = hitungNilaiAkhir(m); // Hitung nilai akhir
  const grade: string = tentukanGrade(akhir); // Tentukan grade-nya
  const nilaiGabung: string = `${m.nilaiTugas}/${m.nilaiUTS}/${m.nilaiUAS}`; // Gabungkan 3 nilai
  // Cetak satu baris dengan lebar kolom yang tetap
  console.log(String(no).padEnd(4) + m.nim.padEnd(17) + m.nama.padEnd(18) + m.jurusan.padEnd(20) + nilaiGabung.padEnd(14) + formatNilai(akhir).padEnd(8) + grade);
}
 
// Fungsi untuk menampilkan sekumpulan data dalam bentuk tabel rapi
function tampilkanDaftar(data: Mahasiswa[]): void {
  cetakHeader(); // Cetak judul kolom
  let no: number = 0; // Penghitung nomor urut
  // Perulangan for...of: ambil satu per satu data mahasiswa
  for (const m of data) {
    no += 1; // Naikkan nomor urut
    cetakBaris(m, no); // Cetak baris data
    // Setiap kelipatan 5 baris diberi garis tipis (memakai operator % dan &&)
    if (no % 5 === 0 && no !== data.length) {
      console.log(buatGaris(86));
    }
  }
  console.log(buatGaris(86)); // Garis penutup tabel
  console.log(`Total: ${no} data`); // Tampilkan jumlah data
}
 
// Fungsi untuk menampilkan seluruh data
function tampilSemua(): void {
  console.log("\n--- Daftar Seluruh Mahasiswa ---");
  // Jika array kosong, tampilkan pesan khusus
  if (daftarMahasiswa.length === 0) {
    console.log("Belum ada data mahasiswa.");
  } else {
    tampilkanDaftar(daftarMahasiswa); // Jika ada data, tampilkan tabel
  }
}
 
// Fungsi untuk menampilkan detail satu mahasiswa berdasarkan NIM
function tampilDetail(): void {
  console.log("\n--- Detail Mahasiswa ---");
  // Jika belum ada data sama sekali, hentikan fungsi
  if (daftarMahasiswa.length === 0) {
    console.log("Belum ada data mahasiswa.");
    return;
  }
  const nim: string = tanya("Masukkan NIM: ").trim(); // Minta NIM yang dicari
  const mhs: Mahasiswa | undefined = daftarMahasiswa.find((m) => m.nim === nim); // Cari dengan find
  // Jika tidak ditemukan, beri pesan lalu keluar
  if (mhs === undefined) {
    console.log("Data dengan NIM tersebut tidak ditemukan.");
    return;
  }
  const akhir: number = hitungNilaiAkhir(mhs); // Hitung nilai akhir
  const grade: string = tentukanGrade(akhir); // Tentukan grade
  const lulus: boolean = akhir >= NILAI_LULUS; // Status lulus bertipe boolean
  // Cetak seluruh detail data
  console.log(`NIM         : ${mhs.nim}`);
  console.log(`Nama        : ${mhs.nama}`);
  console.log(`Jurusan     : ${mhs.jurusan}`);
  console.log(`Nilai Tugas : ${mhs.nilaiTugas}`);
  console.log(`Nilai UTS   : ${mhs.nilaiUTS}`);
  console.log(`Nilai UAS   : ${mhs.nilaiUAS}`);
  console.log(`Nilai Akhir : ${formatNilai(akhir)}`);
  console.log(`Grade       : ${grade} (${deskripsiGrade(grade)})`);
  console.log(`Status      : ${lulus ? "LULUS" : "TIDAK LULUS"}`);
}

// ============================================================
// BAGIAN 5: UPDATE (UBAH DATA)   (Rana)
// ============================================================
 
// Fungsi untuk mengubah data mahasiswa berdasarkan NIM
function ubahMahasiswa(): void {
  console.log("\n--- Ubah Data Mahasiswa ---");
  const nim: string = tanya("Masukkan NIM yang diubah: ").trim(); // Minta NIM
  const mhs: Mahasiswa | undefined = daftarMahasiswa.find((m) => m.nim === nim); // Cari datanya
 
  // TINGKAT 1: cek apakah data ditemukan
  if (mhs !== undefined) {
    console.log("1. Nama  2. Jurusan  3. Nilai Tugas  4. Nilai UTS  5. Nilai UAS");
    const pilihan: string = tanya("Pilih data yang diubah: ").trim(); // Pilihan pengguna
 
    // TINGKAT 2: switch untuk menentukan bagian data yang diubah
    switch (pilihan) {
      case "1":
        mhs.nama = inputTeks("Nama baru"); // Ubah nama
        simpanData(); // Simpan perubahan ke file
        console.log("Nama berhasil diubah.");
        break;
      case "2":
        mhs.jurusan = inputTeks("Jurusan baru"); // Ubah jurusan
        simpanData(); // Simpan perubahan ke file
        console.log("Jurusan berhasil diubah.");
        break;
      case "3": {
        const baru: number = inputNilai("Nilai Tugas baru"); // Minta nilai baru
        // TINGKAT 3: cek apakah nilai benar-benar berubah
        if (baru !== mhs.nilaiTugas) {
          mhs.nilaiTugas = baru; // Simpan nilai baru
          simpanData(); // Simpan perubahan ke file
          console.log("Nilai Tugas berhasil diubah.");
        } else {
          console.log("Nilai sama dengan sebelumnya, tidak ada perubahan.");
        }
        break;
      }
      case "4": {
        const baru: number = inputNilai("Nilai UTS baru"); // Minta nilai baru
        // TINGKAT 3: cek apakah nilai benar-benar berubah
        if (baru !== mhs.nilaiUTS) {
          mhs.nilaiUTS = baru; // Simpan nilai baru
          simpanData(); // Simpan perubahan ke file
          console.log("Nilai UTS berhasil diubah.");
        } else {
          console.log("Nilai sama dengan sebelumnya, tidak ada perubahan.");
        }
        break;
      }
      case "5": {
        const baru: number = inputNilai("Nilai UAS baru"); // Minta nilai baru
        // TINGKAT 3: cek apakah nilai benar-benar berubah
        if (baru !== mhs.nilaiUAS) {
          mhs.nilaiUAS = baru; // Simpan nilai baru
          simpanData(); // Simpan perubahan ke file
          console.log("Nilai UAS berhasil diubah.");
        } else {
          console.log("Nilai sama dengan sebelumnya, tidak ada perubahan.");
        }
        break;
      }
      default:
        console.log("Pilihan tidak valid."); // Jika pilihan di luar 1-5
    }
  } else {
    console.log("Data dengan NIM tersebut tidak ditemukan."); // Pesan jika NIM tidak ada
  }
}
// ============================================================
// BAGIAN 6: DELETE (HAPUS DATA)      (Salsa)
// ============================================================
 
// Fungsi untuk menghapus data berdasarkan NIM, dengan konfirmasi Y/N
function hapusMahasiswa(): void {
  console.log("\n--- Hapus Mahasiswa ---");
  const nim: string = tanya("Masukkan NIM yang dihapus: ").trim(); // Minta NIM
  const mhs: Mahasiswa | undefined = daftarMahasiswa.find((m) => m.nim === nim); // Cari datanya
  // Jika NIM tidak ada, beri pesan lalu keluar
  if (mhs === undefined) {
    console.log("Data dengan NIM tersebut tidak ditemukan.");
    return;
  }
  // Minta konfirmasi dan ubah ke huruf besar agar tidak sensitif huruf
  const yakin: string = tanya(`Yakin hapus ${mhs.nama}? (Y/N): `).trim().toUpperCase();
  // Hapus hanya jika jawabannya Y atau YA
  if (yakin === "Y" || yakin === "YA") {
    const index: number = daftarMahasiswa.findIndex((m) => m.nim === nim); // Cari posisi data
    daftarMahasiswa.splice(index, 1); // Hapus 1 data pada posisi tersebut
    simpanData(); // Simpan perubahan ke file
    console.log("Data berhasil dihapus.");
  } else {
    console.log("Penghapusan dibatalkan.");
  }
}

// ============================================================
// BAGIAN 7: SEARCH (CARI DATA)     (Salsa)
// ============================================================
 
// Fungsi pencarian: kata kunci (tidak sensitif huruf besar/kecil) + 1 filter tambahan
function cariData(): void {
  console.log("\n--- Cari Mahasiswa ---");
  // Kata kunci diubah ke huruf kecil agar pencarian tidak sensitif huruf besar/kecil
  const kata: string = tanya("Kata kunci nama/NIM (kosongkan untuk semua): ").trim().toLowerCase();
  // Tampilkan pilihan filter tambahan
  console.log("Filter tambahan: 1. Tanpa filter  2. Jurusan  3. Status kelulusan  4. Rentang nilai akhir");
  const pilihFilter: string = tanya("Pilih filter: ").trim();
 
  // Tahap 1: saring berdasarkan kata kunci pada nama atau NIM (memakai filter dan ||)
  let hasil: Mahasiswa[] = daftarMahasiswa.filter(
    (m) => m.nama.toLowerCase().includes(kata) || m.nim.includes(kata)
  );
 
  // Tahap 2: saring lagi sesuai filter tambahan yang dipilih
  switch (pilihFilter) {
    case "1":
      break; // Tanpa filter, hasil tidak diubah
    case "2": {
      const j: string = tanya("Nama jurusan: ").trim().toLowerCase(); // Minta jurusan
      hasil = hasil.filter((m) => m.jurusan.toLowerCase().includes(j)); // Saring per jurusan
      break;
    }
    case "3": {
      const s: string = tanya("Status (lulus/tidak): ").trim().toLowerCase(); // Minta status
      // Satu rantai if/else untuk menentukan jenis status yang dicari
      if (s === "lulus") {
        hasil = hasil.filter((m) => hitungNilaiAkhir(m) >= NILAI_LULUS); // Hanya yang lulus
      } else if (s === "tidak") {
        hasil = hasil.filter((m) => hitungNilaiAkhir(m) < NILAI_LULUS); // Hanya yang tidak lulus
      } else {
        console.log("Status tidak dikenali, filter status dilewati.");
      }
      break;
    }
    case "4": {
      let min: number = inputNilai("Nilai akhir minimal"); // Batas bawah
      let max: number = inputNilai("Nilai akhir maksimal"); // Batas atas
      // Jika terbalik, tukar agar min selalu lebih kecil dari max
      if (min > max) {
        const tukar: number = min;
        min = max;
        max = tukar;
      }
      const bawah: number = min; // Salin batas bawah ke konstanta
      const atas: number = max; // Salin batas atas ke konstanta
      // Saring yang nilai akhirnya berada di dalam rentang
      hasil = hasil.filter((m) => {
        const a: number = hitungNilaiAkhir(m); // Hitung nilai akhir tiap mahasiswa
        return a >= bawah && a <= atas; // Cek berada dalam rentang
      });
      break;
    }
    default:
      console.log("Filter tidak valid, ditampilkan tanpa filter."); // Pilihan di luar 1-4
  }
 
  // Tampilkan hasil pencarian
  if (hasil.length === 0) {
    console.log("Data tidak ditemukan.");
  } else {
    tampilkanDaftar(hasil); // Cetak hasil dalam bentuk tabel
  }
}

// ============================================================
// BAGIAN 8: STATISTIK KELAS (TAMBAHAN: map, reduce, forEach)  (Dias)
// ============================================================
 
// Fungsi untuk menampilkan ringkasan statistik nilai seluruh mahasiswa
function tampilStatistik(): void {
  console.log("\n--- Statistik Kelas ---");
  // Jika belum ada data, statistik tidak bisa dihitung
  if (daftarMahasiswa.length === 0) {
    console.log("Belum ada data mahasiswa.");
    return;
  }
  // map: ubah daftar mahasiswa menjadi daftar nilai akhir
  const semuaNilai: number[] = daftarMahasiswa.map((m) => hitungNilaiAkhir(m));
  // reduce: jumlahkan seluruh nilai akhir
  const total: number = semuaNilai.reduce((jumlah, n) => jumlah + n, 0);
  const rata: number = total / semuaNilai.length; // Rata-rata kelas (operator /)
  const tertinggi: number = Math.max(...semuaNilai); // Nilai akhir tertinggi
  const terendah: number = Math.min(...semuaNilai); // Nilai akhir terendah
  let rentang: number = tertinggi; // Mulai dari nilai tertinggi
  rentang -= terendah; // Compound -= : kurangi dengan nilai terendah
  // filter: hitung jumlah mahasiswa yang lulus
  const jumlahLulus: number = daftarMahasiswa.filter((m) => hitungNilaiAkhir(m) >= NILAI_LULUS).length;
  const persenLulus: number = hitungPersentase(jumlahLulus, daftarMahasiswa.length); // Persentase lulus
 
  // Map untuk menghitung jumlah mahasiswa pada tiap grade
  const distribusi: Map<string, number> = new Map<string, number>();
  // forEach: hitung grade setiap mahasiswa
  daftarMahasiswa.forEach((m) => {
    const g: string = tentukanGrade(hitungNilaiAkhir(m)); // Grade mahasiswa ini
    distribusi.set(g, (distribusi.get(g) ?? 0) + 1); // Tambah hitungannya
  });
 
  // Cetak seluruh ringkasan
  console.log(`Jumlah mahasiswa : ${daftarMahasiswa.length}`);
  console.log(`Rata-rata        : ${formatNilai(rata)}`);
  console.log(`Tertinggi        : ${formatNilai(tertinggi)}`);
  console.log(`Terendah         : ${formatNilai(terendah)}`);
  console.log(`Selisih          : ${formatNilai(rentang)}`);
  console.log(`Lulus            : ${jumlahLulus} (${formatNilai(persenLulus)}%)`);
  // for...of: cetak jumlah mahasiswa untuk tiap grade
  for (const g of ["A", "B", "C", "D", "E"]) {
    console.log(`Grade ${g}          : ${distribusi.get(g) ?? 0}`);
  }
}
 // ============================================================
// BAGIAN 9: MENU UTAMA
// ============================================================
 
// Fungsi tanpa parameter untuk mencetak daftar menu
function tampilMenu(): void {
  console.log("\n" + buatGaris(40));
  console.log("   SISTEM DATA MAHASISWA DAN NILAI");
  console.log(buatGaris(40));
  console.log("1. Tambah Data");
  console.log("2. Lihat Semua Data");
  console.log("3. Lihat Detail (by NIM)");
  console.log("4. Ubah Data");
  console.log("5. Hapus Data");
  console.log("6. Cari Data");
  console.log("7. Statistik Kelas");
  console.log("0. Keluar");
}
 
// Fungsi utama yang menjalankan menu berulang sampai pengguna memilih keluar
function main(): void {
  let jalan: boolean = true; // Penanda program masih berjalan
  // Perulangan while: menu terus tampil sampai jalan menjadi false
  while (jalan) {
    tampilMenu(); // Tampilkan menu
    const pilihan: string = tanya("Pilih menu: ").trim(); // Baca pilihan pengguna
 
    // switch menentukan fitur yang dijalankan sesuai pilihan
    switch (pilihan) {
      case "1":
        tambahMahasiswa(); // Fitur Create
        break;
      case "2":
        tampilSemua(); // Fitur Read (semua data)
        break;
      case "3":
        tampilDetail(); // Fitur Read (detail per NIM)
        break;
      case "4":
        ubahMahasiswa(); // Fitur Update
        break;
      case "5":
        hapusMahasiswa(); // Fitur Delete
        break;
      case "6":
        cariData(); // Fitur Search
        break;
      case "7":
        tampilStatistik(); // Fitur tambahan statistik
        break;
      case "0":
        jalan = false; // Hentikan perulangan menu
        console.log("Terima kasih, program selesai.");
        break;
      default:
        console.log("Menu tidak valid! Pilih angka 0 sampai 7."); // Input menu salah ditangani
    }
  }
}
 
// Memanggil fungsi utama untuk memulai program
main();
