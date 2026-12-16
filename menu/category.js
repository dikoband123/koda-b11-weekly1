export const categories = {
  "1": { name: "Donuts", key: "donuts" },
  "2": { name: "Coffee", key: "coffee" },
  "3": { name: "Non Coffee", key: "nonCoffee" },
  "4": { name: "Bottles", key: "bottle" },
  "5": { name: "Yogurt", key: "yogurt" },
  "6": { name: "Hampers", key: "hampers" },
  "7": { name: "Merchandise", key: "merchandise" },
  "8": { name: "Cookies", key: "cookies" },
};

export function categoryMenu() {
  console.log("\n===== Pilihan Menu =====");
  console.log("====== Kategori ======");
  console.log();
  for (const [number, category] of Object.entries(categories)) {
    console.log(`${number}. ${category.name}`);
  }
  console.log("0. Kembali");
  console.log();
}
