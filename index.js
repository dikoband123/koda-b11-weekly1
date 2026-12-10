const readline = new require("readline/promises");
const { stdin: input, stdout: output } = new require("node:process");
const inpt = readline.createInterface({ input, output });

let cart = [];
let history = [];

const menu = {
  donuts: [
    { id: 1, name: "Donuts 2 Lusin     ", price: 195 },
    { id: 2, name: "Donuts 1 Lusin     ", price: 102 },
    { id: 3, name: "Donuts 1/2 Lusin   ", price: 64 },
    { id: 4, name: "J.Pops 2 Lusin     ", price: 64 },
    { id: 5, name: "J.Pops DIY         ", price: 64 },
    { id: 6, name: "J.Cronut           ", price: 102 },
    { id: 7, name: "Family Treats C    ", price: 125 },
    { id: 8, name: "Family Treats D    ", price: 163 },
    { id: 9, name: "Mix Package        ", price: 160 },
    { id: 10, name: "Mix Combo Treats  ", price: 79 },
    { id: 11, name: "J.Clubs 1 Lusin   ", price: 192 },
    { id: 12, name: "J.Clubs 1/2 Lusin ", price: 192 },
  ],
  coffee: [
    { id: 1, name: "Ice Calssic Mont Blanc              ", price: 35 },
    { id: 2, name: "Ice Coconut Coffee (L)              ", price: 33 },
    { id: 3, name: "Iced Lemon Lime Coffee (L)          ", price: 33 },
    { id: 4, name: "Iced Lychee Coffee (L)              ", price: 33 },
    { id: 5, name: "Iced Passion Fruit Coffee (L)       ", price: 33 },
    { id: 6, name: "Iced Peach Orange Coffee (L)        ", price: 33 },
    { id: 7, name: "Iced Americano Classic (L)          ", price: 23 },
    { id: 8, name: "Hot Americano Classic (L)           ", price: 23 },
    { id: 9, name: "Iced Cappuccino (L)                 ", price: 29 },
    { id: 10, name: "Hot Cappuccino (L)                 ", price: 29 },
    { id: 11, name: "Iced Italian Latte (L)             ", price: 29 },
    { id: 12, name: "Iced Avocado Latte (L)             ", price: 35 },
    { id: 13, name: "Frappe Avocado Latte (L)           ", price: 40 },
    { id: 14, name: "Iced Butterscotch Salt (L)         ", price: 33 },
    { id: 15, name: "Iced Aren Caramel (L)              ", price: 30 },
    { id: 16, name: "Paket 10 New Drip Coffee Signature ", price: 190 },
  ],
  nonCoffee: [
    { id: 1, name: "Iced Lychee Tea          ", price: 32 },
    { id: 2, name: "Frappe Black Forest (L)  ", price: 40 },
    { id: 3, name: "Iced Swiss Chocolate (L) ", price: 34 },
    { id: 4, name: "Iced Matcha Latte (L)    ", price: 35 },
    { id: 5, name: "Iced Thai Latte (L)      ", price: 22 },
  ],
  bottle: [
    { id: 1, name: "Iced Americano 1L     ", price: 80 },
    { id: 2, name: "Iced Latte 1L         ", price: 80 },
    { id: 3, name: "Iced Jcoccino 1L      ", price: 80 },
    { id: 4, name: "Iced Brown Sugar 1L   ", price: 80 },
    { id: 5, name: "Iced Thai Tea 1L      ", price: 80 },
    { id: 6, name: "Iced Chocolate 1L     ", price: 80 },
    { id: 7, name: "Iced Mocha 1L         ", price: 80 },
    { id: 8, name: "Iced Lemon Tea 1L     ", price: 60 },
    { id: 9, name: "Lychee Tea 1L         ", price: 80 },
    { id: 10, name: "J.Co Juice Orange    ", price: 25 },
    { id: 11, name: "J.Co Juice Apple     ", price: 25 },
    { id: 12, name: "J.Co Juice Mix Fruit ", price: 25 },
  ],
  yogurt: [{ id: 1, name: "J.Cool To Go", price: 75 }],
  cookies: [
    { id: 1, name: "Cashew Crunchy       ", price: 80 },
    { id: 2, name: "Cashew Original      ", price: 80 },
    { id: 3, name: "Caramel Almong       ", price: 99 },
    { id: 4, name: "Cheezy Rich          ", price: 115 },
    { id: 5, name: "Choco Almond         ", price: 125 },
    { id: 6, name: "Golder Nastar        ", price: 115 },
    { id: 7, name: "Original Almond      ", price: 125 },
    { id: 8, name: "St.Choco             ", price: 99 },
    { id: 9, name: "Caramel Almond M     ", price: 88 },
    { id: 10, name: "Cheezy Rich M       ", price: 95 },
    { id: 11, name: "Choco Almond M      ", price: 95 },
    { id: 12, name: "Golden Nastar M     ", price: 88 },
    { id: 13, name: "Lady Finger M       ", price: 88 },
    { id: 14, name: "Original Almond M   ", price: 102 },
    { id: 15, name: "St.Choco M          ", price: 88 },
    { id: 16, name: "Caramel Almond S    ", price: 65 },
    { id: 17, name: "Cheese Balls S      ", price: 65 },
    { id: 18, name: "Cheezy Rich S       ", price: 65 },
    { id: 19, name: "St.Choco S          ", price: 65 },
    { id: 20, name: "Cheese Strip L      ", price: 75 },
    { id: 21, name: "Choco Strip L       ", price: 75 },
    { id: 22, name: "Cheese Strip M      ", price: 55 },
    { id: 23, name: "Choco Strip M       ", price: 55 },
    { id: 24, name: "Choco Nutzy Cookie  ", price: 27 },
    { id: 25, name: "Nutty Fruity Cookie ", price: 27 },
  ],
  hampers: [
    { id: 1, name: "Sessional Mars Hamper           ", price: 1289 },
    { id: 2, name: "Sessional Venus Hamper          ", price: 1089 },
    { id: 3, name: "Sessional Moon Hamper           ", price: 839 },
    { id: 4, name: "Sessional Blessing Hamper       ", price: 609 },
    { id: 5, name: "Sessional Blossom Hamper        ", price: 589 },
    { id: 6, name: "Sessional Cheer Hamper          ", price: 549 },
    { id: 7, name: "Sessional Delight Hamper        ", price: 499 },
    { id: 8, name: "Sessional Charm Hamper          ", price: 469 },
    { id: 9, name: "Sessional Grace Hamper          ", price: 429 },
    { id: 10, name: "Sessional Sparkling Duo Blue   ", price: 309 },
    { id: 11, name: "Sessional Sparkling Duo Green  ", price: 309 },
    { id: 12, name: "Sessional Sparkling Duo Red    ", price: 309 },
    { id: 13, name: "Sessional Sparkling Duo Yellow ", price: 309 },
    { id: 14, name: "Sessional Red Roses Hamper     ", price: 659 },
    { id: 15, name: "Sessional Blue Iris Hamper     ", price: 659 },
    { id: 16, name: "Sessional Marigold Hamper      ", price: 659 },
  ],
  merchandise: [
    { id: 1, name: "J.Co Monogram Black Mug      ", price: 99 },
    { id: 2, name: "J.Co Monogram Color Mug      ", price: 99 },
    { id: 3, name: "J.Co Monogram Cream Mug      ", price: 99 },
    { id: 4, name: "J.Co Monogram Grey Mug       ", price: 99 },
    { id: 5, name: "J.Co Monogram Orage Mug      ", price: 99 },
    { id: 6, name: "Peacock Bloom Mug            ", price: 99 },
    { id: 7, name: "Earthy Carry Tumbler         ", price: 249 },
    { id: 8, name: "Monogram Screw Carry Tumbler ", price: 259 },
    { id: 9, name: "Ribbon Tumbler               ", price: 259 },
    { id: 10, name: "Eco Bag Besar               ", price: 5 },
    { id: 11, name: "Eco Bag Kecil               ", price: 4 },
  ],
};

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

function findMenuItem(items, selectedId, callback) {
  const selected = items.find(function (item) {
    return String(item.id) === selectedId;
  });

  callback(selected);
}

async function choiceMenu(items) {
  console.log("==== Pilihan Menu ====");
  console.log();
  console.log("====== Kategori ======");
  console.log();
  for (let i = 0; i < items.length; i++) {
    console.log(`${items[i].id}. ${items[i].name}: (Rp.${items[i].price}.000)`);
  }
  console.log("0. Kembali ke menu utama");
  console.log();

  const choice = await inpt.question("Pilih yang ingin dipesan: ");
  if (choice.trim() === "0") {
    return;
  }

  findMenuItem(items, choice.trim(), function (selected) {
    if (!selected) {
      console.log("Pilihan tidak valid.");
      return;
    }

    cart.push(selected);
    console.log(`"${selected.name.trim()}" ditambah ke keranjang!`);
  });
}

async function show() {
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
            // Sesuaikan dengan properti menu yang tepat jika berbeda dari hampers
            await choiceMenu(menu.hampers);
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
          console.log("Keranjang masih kosong.\n");
        } else {
          let total = 0;
          for (let i = 0; i < cart.length; i++) {
            const item = cart[i];
            console.log(`${i + 1}. ${item.name.trim()} - Rp.${item.price}.000`);
            total += item.price;
          }
          console.log(`Total: Rp.${total}.000\n`);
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
              `${i + 1}. ${transaction.itemName} - Rp.${transaction.total}.000`
            );
          }
          console.log();
        }
        break;
      }

      case "4": {
        if (cart.length === 0) {
          console.log(
            "Keranjang masih kosong. Tidak ada transaksi yang dapat diproses.\n"
          );
        } else {
          let total = 0;
          for (let i = 0; i < cart.length; i++) {
            total += cart[i].price;
          }
          history.push({
            itemName: cart.map((item) => item.name.trim()).join(", "),
            total: total,
          });
          cart = [];
          console.log(`Checkout berhasil. Total: Rp.${total}.000\n`);
        }
        break;
      }

      case "5": {
        console.log("Terima kasih, sampai jumpa lagi!");
        inpt.close();
        return;
      }

      default: {
        console.log("Pilihan tidak ada.\n");
        break;
      }
    }
  }
}

show();