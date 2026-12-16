import { mainMenu } from "./menu/main.js";
import { categories, categoryMenu } from "./menu/category.js";
import { choiceMenu } from "./menu/choice.js";
import { cartMenu, cartTotal } from "./menu/cart.js";
import { historyMenu } from "./menu/history.js";
import { rupiah } from "./menu/format.js";
import { inpt, askYesNo } from "./input.js";

const url = "https://raw.githubusercontent.com/dikoband123/koda-b11-weekly1/main/menu.json";

async function loadMenu() {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Gagal mengambil menu. Status: " + response.status);
  }
  return response.json();
}

const cart = [];
const history = [];

async function orderMenu(menu) {
  categoryMenu();
  const choice = (await inpt.question("Pilih kategori: ")).trim();

  if (choice === "0") {
    return;
  }

  const category = categories[choice];
  if (!category) {
    console.log("Kategori tidak ada.\n");
    return;
  }

  await choiceMenu(menu[category.key], cart, category.key);
}

async function checkout() {
  if (cart.length === 0) {
    console.log("\nKeranjang masih kosong. Tidak ada transaksi yang dapat diproses.\n");
    return;
  }

  const total = cartTotal(cart);
  const confirmed = await askYesNo(
    `Total pembayaran ${rupiah(total)}. Apakah Anda yakin ingin membayar? (y/n): `
  );
  if (!confirmed) {
    console.log("Pembayaran dibatalkan.\n");
    return;
  }

  history.push({
    items: cart.map((item) => `${item.name} x${item.quantity}`),
    total: total,
  });
  cart.length = 0;
  console.log(`Checkout berhasil. Total: ${rupiah(total)}\n`);
}

async function show(menu) {
  while (true) {
    mainMenu();
    const choice = (await inpt.question("Masukkan pilihan: ")).trim();

    switch (choice) {
      case "1":
        await orderMenu(menu);
        break;

      case "2":
        cartMenu(cart);
        break;

      case "3":
        historyMenu(history);
        break;

      case "4":
        await checkout();
        break;

      case "0": {
        console.log("Terima kasih, sampai jumpa lagi!");
        inpt.close();
        return;
      }

      default:
        console.log("Pilihan tidak ada.\n");
        break;
    }
  }
}

loadMenu()
  .then(show)
  .catch((error) => {
    console.error("Gagal memulai aplikasi:", error);
    inpt.close();
  });