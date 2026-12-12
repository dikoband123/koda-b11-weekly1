const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");
const inpt = readline.createInterface({ input, output });

const url = "https://raw.githubusercontent.com/dikoband123/koda-b11-weekly1/main/menu.json";

async function loadMenu() {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Gagal mengambil menu. Status: " + response.status);
  }
  return response.json();
}

let cart = [];
let history = [];

function mainMenu() {
  console.log("=== SELAMAT DATANG ===");
  console.log("===     J.CO       ===");
  console.log();
  console.log("1. Pilihan Menu");
  console.log("2. Cek Keranjang");
  console.log("3. History Transaksi");
  console.log("4. Checkout");
  console.log("5. Keluar");
  console.log();
}

function categoryMenu() {
  console.log();
  console.log("==== Pilihan Menu ====");
  console.log();
  console.log("====== Kategori ======");
  console.log();
  console.log("1. Donuts");
  console.log("2. Coffee");
  console.log("3. Non Coffee");
  console.log("4. Bottles");
  console.log("5. Yogurt");
  console.log("6. Hampers");
  console.log("7. Merchandise");
  console.log("8. Cookies");
  console.log("0. Kembali");
  console.log();
}

async function choiceMenu(items) {
  console.log("==== Pilihan Menu ====");
  console.log();
  console.log("====== Kategori ======");
  console.log();
  items.forEach(element => {
    console.log(`${element.id}. ${element.name}: (Rp.${element.price.toLocaleString("id-ID")})`);
  });
  console.log("0. Kembali ke menu utama");
  console.log();

  const choice = await inpt.question("Pilih yang ingin dipesan: ");
  if (choice.trim() === "0") {
    return;
  }

  const selected = items.find(function (item) {
    return String(item.id) === choice.trim();
  });
  if (!selected) {
    console.log("Pilihan tidak valid.");
    return;
  }

  const qty = Number(await inpt.question("Pilih berapa jumlahnya: "));
  if (!Number.isInteger(qty) || qty <= 0) {
    console.log("Jumlah harus berupa angka lebih dari 0");
    return;
  }

  const existingItem = cart.find(function (item) {
    return item.id === selected.id;
  });

  if (existingItem) {
    existingItem.quantity += qty; 
    existingItem.subtotal = existingItem.price * existingItem.quantity;
  } else {
    cart.push({
      id: selected.id,
      name: selected.name,
      price: selected.price,
      quantity: qty,
      subtotal: selected.price * qty,
    });
  }

  console.log(
    `"${selected.name.trim()}" (x${qty}) ditambah ke keranjang!`
  );
}

async function show(menu) {
  while (true) {
    mainMenu();
    const choice1 = (await inpt.question("Masukkan pilihan: ")).trim();

    switch (choice1) {
      case "1": {
        categoryMenu();
        const choice2 = (await inpt.question("Pilih kategori: ")).trim();

        switch (choice2) {
          case "1":
            await choiceMenu(menu.donuts);
            break;
          case "2":
            await choiceMenu(menu.coffee);
            break;
          case "3":
            await choiceMenu(menu.nonCoffee);
            break;
          case "4":
            await choiceMenu(menu.bottle);
            break;
          case "5":
            await choiceMenu(menu.yogurt);
            break;
          case "6":
            await choiceMenu(menu.hampers);
            break;
          case "7":
            await choiceMenu(menu.merchandise);
            break;
          case "8":
            await choiceMenu(menu.cookies);
            break;
          case "0":
            break;
          default:
            console.log("Kategori tidak ada.\n");
            break;
        }
        break;
      }

      case "2": {
        console.log("\n===== Keranjang =====");
        if (cart.length === 0) {
          console.log("Keranjang masih kosong.");
          console.log();
        } else {
          let total = 0;
          for (let i = 0; i < cart.length; i++) {
            const item = cart[i];
            console.log(
              `${i + 1}. ${item.name.trim()} - Rp.${item.price.toLocaleString("id-ID")} x${item.quantity} (Rp.${item.subtotal.toLocaleString("id-ID")})`
            );
            total += item.subtotal;
          }
          console.log(`Total: Rp.${total.toLocaleString("id-ID")}\n`);
        }
        break;
      }

      case "3": {
        console.log("\n===== History Transaksi =====");
        if (history.length === 0) {
          console.log("Belum ada transaksi.\n");
        } else {
          for (let i = 0; i < history.length; i++) {
            const transaction = history[i];
            console.log(
              `${i + 1}. ${transaction.itemName} - Rp.${transaction.total.toLocaleString("id-ID")}`
            );
          }
          console.log();
        }
        break;
      }

      case "4": {
        if (cart.length === 0) {
          console.log();
          console.log(
            "Keranjang masih kosong. Tidak ada transaksi yang dapat diproses.\n"
          );
        } else {
          let total = 0;
          for (let i = 0; i < cart.length; i++) {
            total += cart[i].subtotal;
          }

          const confirmation = (
            await inpt.question(
              `Total pembayaran Rp.${total.toLocaleString("id-ID")}. Apakah Anda yakin ingin membayar? (y/n): `
            )
          ).trim().toLowerCase();

          if (confirmation !== "y" && confirmation !== "ya") {
            console.log("Pembayaran dibatalkan.\n");
            break;
          }
          history.push({
            itemName: cart
              .map((item) => `${item.name.trim()} x${item.quantity}`)
              .join(", "),
            total: total,
          });
          cart = [];
          console.log(`Checkout berhasil. Total: Rp.${total.toLocaleString("id-ID")}`);
        }
        break;
      }

      case "5": {
        console.log("Terima kasih, sampai jumpa lagi!");
        inpt.close();
        return;
      }

      default: {
        console.log("Pilihan tidak ada.");
        console.log();
        break;
      }
    }
  }
}

loadMenu()
  .then(show)
  .catch((error) => {
    console.error("Gagal memulai aplikasi:", error);
    inpt.close();
    process.exitCode = 1;
  });