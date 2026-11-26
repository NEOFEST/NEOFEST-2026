// Email yang boleh membuka dashboard admin (/admin). PRD AD-01: "akses dibatasi
// hanya untuk email panitia". Admin memakai akun ITERA; satu pengecualian non-ITERA.
//
// UNTUK TIM BACKEND: daftar ini dipakai `bolehAdmin()` (lib/admin/izin.ts) dan
// HARUS dicek di server setelah login Google, bukan hanya di tampilan.
// Tambah akun ITERA staf lain di sini setelah dikumpulkan.
export const EMAIL_ADMIN: string[] = [
  "aulia.125140204@student.itera.ac.id",
  "guritasayangrere@gmail.com",
];
