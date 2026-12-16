import { inpt, askYesNo } from "../input.js";
import { addToCart } from "./cart.js";
import { rupiah } from "./format.js";

function printItems(items) {
  console.log("\n===== Pilihan Menu =====");
  console.log();
  items.forEach((item) => {
    console.log(
      `${String(item.id).padStart(2)}. ${item.name.trim().padEnd(34)} ${rupiah(item.price).padStart(12)}`
    );
  });
  console.log(" 0. Kembali ke menu utama");
  console.log();
}

export async function choiceMenu(items, cart, category) {
  while (true) {
    printItems(items);

    const choice = (await inpt.question("Pilih yang ingin dipesan: ")).trim();
    if (choice === "0") {
      return;
    }

    const selected = items.find((item) => String(item.id) === choice);
    if (!selected) {
      console.log("Pilihan tidak valid.\n");
      return;
    }

    const qty = Number((await inpt.question("Pilih berapa jumlahnya: ")).trim());
    if (!Number.isInteger(qty) || qty <= 0) {
      console.log("Jumlah harus berupa angka lebih dari 0\n");
      return;
    }

    addToCart(cart, category, selected, qty);
    console.log(`\n"${selected.name.trim()}" x${qty} ditambah ke keranjang!\n`);

    if (!(await askYesNo("Ingin memesan lagi? (y/n): "))) {
      return;
    }
  }
}
