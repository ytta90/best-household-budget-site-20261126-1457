# Dompet Rumah

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/ytta90/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/ytta90/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Situs budget rumah tangga untuk "Keluarga Hartono" (Jakarta, November 2026, rupiah): pemasukan Rp 18.500.000, pengeluaran Rp 13.025.500, tabungan Rp 3.100.000 — semua angka nyata dan konsisten, dihitung dari satu store yang sama. Situs statis yang bekerja luring di desktop dan ponsel.

## Run it

```sh
node serve.ts
```

Lalu buka http://localhost:8080. Tidak ada build step dan tidak ada permintaan jaringan: semua berkas ada di `app/`.

## Isinya

- **Dashboard** — ringkasan bulan ini, donat pengeluaran per kategori, dan grafik batang enam bulan.
- **Budget planner** — anggaran per kategori dengan sisa dan peringatan saat melewati batas; ubah angkanya dan semua total ikut berubah.
- **Expenses** — daftar transaksi dengan filter kategori dan pencarian; tambah pengeluaran baru, total langsung terhitung ulang.
- **Goals** — target tabungan (dana darurat, liburan, DP rumah) dengan progres; tambah kontribusi atau buat goal baru.
- **Bills** — tagihan rutin bulanan dengan tanggal jatuh tempo; tandai lunas dan lihat yang masih menunggak.
- **Reports** — perbandingan bulan ke bulan dan kategori dengan pengeluaran terbesar.
- **Guide** — cara keluarga memakai situs ini dan aturan 50/30/20.

Semua perubahan tersimpan di localStorage. Grafik SVG digambar dari data sendiri, tanpa library luar.

## Penyerahan

`main.ts` menyalin `app/` dan `screenshots/` ke `/output` dan menulis `/output/dossier.json` dengan library make.fun yang divendor di `vendor/makefun-frontend.ts`.
