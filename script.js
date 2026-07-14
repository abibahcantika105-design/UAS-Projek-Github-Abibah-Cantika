// Data nama produk untuk ditampilkan di struk
const namaProduk = {
  ebook: "E-Book — Belajar Python untuk Pemula",
  kursus: "Kursus Online — Digital Marketing Mastery",
  software: "Software — PhotoEdit Pro Lisensi 1 Tahun"
};

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

function prosesPesanan() {
  const nama = document.getElementById("nama").value.trim();
  const produk = document.getElementById("produk").value;
  const jumlah = parseInt(document.getElementById("jumlah").value);

  // Validasi input
  if (nama === "") {
    alert("Mohon isi nama pemesan!");
    return;
  }
  if (produk === "") {
    alert("Mohon pilih produk terlebih dahulu!");
    return;
  }
  if (isNaN(jumlah) || jumlah <= 0) {
    alert("Jumlah pesanan harus berupa angka positif!");
    return;
  }

  // Menentukan harga satuan berdasarkan produk (percabangan switch/case)
  let hargaSatuan;
  switch (produk) {
    case "ebook":
      hargaSatuan = 75000;
      break;
    case "kursus":
      hargaSatuan = 250000;
      break;
    case "software":
      hargaSatuan = 150000;
      break;
    default:
      hargaSatuan = 0;
  }

  // Perhitungan subtotal
  const subtotal = hargaSatuan * jumlah;

  // Nomor struk sederhana berbasis waktu
  const noStruk = "DGK-" + Date.now().toString().slice(-6);
  const waktu = new Date().toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short"
  });

  // Manipulasi DOM: render struk ke dalam wrapper
  const wrapper = document.getElementById("strukWrapper");
  wrapper.innerHTML = `
    <div class="receipt">
      <h6>Digitalku</h6>
      <p class="sub">Struk Pemesanan Produk Digital</p>
      <hr>
      <div class="row-line"><span>No. Struk</span><span>${noStruk}</span></div>
      <div class="row-line"><span>Tanggal</span><span>${waktu}</span></div>
      <div class="row-line"><span>Nama Pemesan</span><span>${nama}</span></div>
      <hr>
      <div class="row-line"><span>Produk</span><span>${namaProduk[produk]}</span></div>
      <div class="row-line"><span>Harga Satuan</span><span>${formatRupiah(hargaSatuan)}</span></div>
      <div class="row-line"><span>Jumlah</span><span>${jumlah} pcs</span></div>
      <hr>
      <div class="total-line"><span>Subtotal</span><span>${formatRupiah(subtotal)}</span></div>
      <p class="stamp">✓ PESANAN DIPROSES</p>
    </div>
  `;
}