import { rupiah } from "./format.js";

export function historyMenu(history) {
  console.log("\n===== History Transaksi =====");
  if (history.length === 0) {
    console.log("Belum ada transaksi.\n");
    return;
  }

  history.forEach((transaction, index) => {
    console.log(`${index + 1}. ${transaction.items.join(", ")} - ${rupiah(transaction.total)}`);
  });
  console.log();
}
