# Aplikasi Pemesanan J.CO

## Flowchart

```mermaid
flowchart TD
    mulai@{ shape: circle, label: "Mulai" }
    ambilDataUrl@{ shape: lean-r, label: "Data dari URL"}
    cekResponseOk@{ shape: diamond, label: "Response.ok"}
    tampilkanGagalMuat@{ shape: rect, label: "Gagal memuat aplikasi" }
    tutupReadline@{ shape: rect, label: "Tutup readline"}
    keluarDenganGagal@{ shape: circle, label: "Keluar dengan status gagal" }
    ubahResponsMenjadiMenu@{ shape: rect, label: "Ubah respons menjadi menu" }
    tampilkanMenuUtama@{ shape: rect, label: "Tampilkan menu utama" }
    inputPilihanUtama@{ shape: lean-r, label: "Masukkan pilihan 1-5" }
    cekPilihanUtama@{ shape: diamond, label: "Pilihan utama" }
    tampilkanKategori@{ shape: rect, label: "Tampilkan kategori" }
    inputKategori@{ shape: lean-r, label: "Pilih kategori atau 0" }
    cekKategori@{ shape: diamond, label: "Kategori dipilih" }
    ambilMenuKategori@{ shape: rect, label: "Ambil menu sesuai kategori" }
    tampilkanDaftarMenu@{ shape: rect, label: "Tampilkan id, nama, dan harga" }
    inputIdMenu@{ shape: lean-r, label: "Pilih id menu atau 0" }
    cekIdMenu@{ shape: diamond, label: "Id menu valid" }
    inputJumlahPesanan@{ shape: lean-r, label: "Masukkan jumlah pesanan" }
    cekJumlahPesanan@{ shape: diamond, label: "Jumlah valid" }
    tampilkanJumlahTidakValid@{ shape: rect, label: "Tampilkan jumlah tidak valid" }
    cekProdukDiKeranjang@{ shape: diamond, label: "Produk sudah ada di keranjang" }
    perbaruiJumlahSubtotal@{ shape: rect, label: "Tambah quantity dan subtotal" }
    tambahkanProdukKeKeranjang@{ shape: rect, label: "Tambahkan produk ke keranjang" }
    tampilkanProdukDitambahkan@{ shape: rect, label: "Tampilkan produk berhasil ditambah" }
    tampilkanPilihanTidakValid@{ shape: rect, label: "Tampilkan pilihan tidak valid" }
    tampilkanKategoriTidakAda@{ shape: rect, label: "Tampilkan kategori tidak ada" }
    tampilkanIsiKeranjang@{ shape: rect, label: "Tampilkan isi keranjang" }
    cekKeranjangKosong@{ shape: diamond, label: "Keranjang kosong" }
    tampilkanKeranjangKosong@{ shape: rect, label: "Tampilkan keranjang masih kosong" }
    tampilkanRiwayatTransaksi@{ shape: rect, label: "Tampilkan history transaksi" }
    cekRiwayatKosong@{ shape: diamond, label: "History kosong" }
    tampilkanBelumAdaTransaksi@{ shape: rect, label: "Tampilkan belum ada transaksi" }
    cekKeranjangUntukCheckout@{ shape: diamond, label: "Keranjang kosong untuk checkout" }
    tampilkanCheckoutKeranjangKosong@{ shape: rect, label: "Tampilkan keranjang kosong" }
    hitungTotalPembayaran@{ shape: rect, label: "Hitung total pembayaran" }
    inputKonfirmasiCheckout@{ shape: lean-r, label: "Konfirmasi y/n" }
    cekKonfirmasiCheckout@{ shape: diamond, label: "Konfirmasi y atau ya" }
    tampilkanPembayaranDibatalkan@{ shape: rect, label: "Tampilkan pembayaran dibatalkan" }
    simpanTransaksiKeRiwayat@{ shape: rect, label: "Tambahkan transaksi ke history" }
    kosongkanKeranjang@{ shape: rect, label: "Kosongkan keranjang" }
    tampilkanCheckoutBerhasil@{ shape: rect, label: "Tampilkan checkout berhasil" }
    tampilkanTerimaKasih@{ shape: rect, label: "Tampilkan terima kasih" }
    selesai@{ shape: dbl-circ, label: "Selesai" }
    tampilkanPilihanTidakAda@{ shape: rect, label: "Tampilkan pilihan tidak ada" }

    mulai --> ambilDataUrl --> cekResponseOk -- Tidak --> tampilkanGagalMuat --> tutupReadline --> keluarDenganGagal

    cekResponseOk -- Ya --> ubahResponsMenjadiMenu --> tampilkanMenuUtama --> inputPilihanUtama --> cekPilihanUtama -- "1. Pilihan Menu" --> tampilkanKategori
    tampilkanKategori --> inputKategori
    inputKategori --> cekKategori -- "0" --> tampilkanMenuUtama
    cekKategori -- "1-8" --> ambilMenuKategori
    cekKategori -- "Kategori lain" --> tampilkanKategoriTidakAda
    tampilkanKategoriTidakAda --> tampilkanMenuUtama
    ambilMenuKategori --> tampilkanDaftarMenu
    tampilkanDaftarMenu --> inputIdMenu
    inputIdMenu --> cekIdMenu -- "0" --> tampilkanMenuUtama
    cekIdMenu -- "ID valid" --> inputJumlahPesanan
    inputJumlahPesanan --> cekJumlahPesanan

    cekJumlahPesanan -- Tidak --> tampilkanJumlahTidakValid
    tampilkanJumlahTidakValid --> tampilkanMenuUtama
    cekJumlahPesanan -- Ya --> cekProdukDiKeranjang

    cekProdukDiKeranjang -- Ya --> perbaruiJumlahSubtotal
    cekProdukDiKeranjang -- Tidak --> tambahkanProdukKeKeranjang
    perbaruiJumlahSubtotal --> tampilkanProdukDitambahkan
    tambahkanProdukKeKeranjang --> tampilkanProdukDitambahkan
    tampilkanProdukDitambahkan --> tampilkanMenuUtama

    cekIdMenu -- "ID tidak valid" --> tampilkanPilihanTidakValid
    tampilkanPilihanTidakValid --> tampilkanMenuUtama

    cekPilihanUtama -- "2. Cek Keranjang" --> cekKeranjangKosong
    cekKeranjangKosong -- Ya --> tampilkanKeranjangKosong
    tampilkanKeranjangKosong --> tampilkanMenuUtama
    cekKeranjangKosong -- Tidak --> tampilkanIsiKeranjang
    tampilkanIsiKeranjang --> tampilkanMenuUtama 

    cekPilihanUtama -- "3. History Transaksi" --> tampilkanRiwayatTransaksi
    tampilkanRiwayatTransaksi --> cekRiwayatKosong
    cekRiwayatKosong -- Ya --> tampilkanBelumAdaTransaksi
    tampilkanBelumAdaTransaksi --> tampilkanMenuUtama
    cekRiwayatKosong -- Tidak --> tampilkanMenuUtama

    cekPilihanUtama -- "4. Checkout" --> cekKeranjangUntukCheckout
    cekKeranjangUntukCheckout -- Ya --> tampilkanCheckoutKeranjangKosong
    tampilkanCheckoutKeranjangKosong --> tampilkanMenuUtama
    cekKeranjangUntukCheckout -- Tidak --> hitungTotalPembayaran
    hitungTotalPembayaran --> inputKonfirmasiCheckout
    inputKonfirmasiCheckout --> cekKonfirmasiCheckout -- Tidak --> tampilkanPembayaranDibatalkan
    tampilkanPembayaranDibatalkan --> tampilkanMenuUtama
    cekKonfirmasiCheckout -- Ya --> simpanTransaksiKeRiwayat
    simpanTransaksiKeRiwayat --> kosongkanKeranjang
    kosongkanKeranjang --> tampilkanCheckoutBerhasil
    tampilkanCheckoutBerhasil --> tampilkanMenuUtama

    cekPilihanUtama -- "5. Keluar" --> tampilkanTerimaKasih
    tampilkanTerimaKasih --> tutupReadline
    tutupReadline --> selesai

    cekPilihanUtama -- "Pilihan lain" --> tampilkanPilihanTidakAda
    tampilkanPilihanTidakAda --> tampilkanMenuUtama

```